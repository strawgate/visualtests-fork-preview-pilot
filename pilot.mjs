import { createHash, randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import assert from 'node:assert/strict';

const repository = 'strawgate/visualtests-fork-preview-pilot';
const token = 'vtfork_' + randomBytes(32).toString('hex');
let body, screenshot, received = false, exchanges = 0;
const bytes = async (req) => {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
};
const json = async (req) => JSON.parse(await bytes(req));
const get = async (path) => {
  let resp = await fetch(`https://api.github.com/repos/${repository}/${path}`, {
    headers: {
      'accept': 'application/vnd.github+json',
      'authorization': `Bearer ${process.env.PILOT_API_TOKEN}`,
    },
  });
  if (resp.status === 404 && path.startsWith('actions/artifacts/')) return null;
  assert.equal(resp.status, 200, path);
  return resp.json();
};
const server = createServer(async (req, res) => {
  const reply = (data, status = 200) => res.writeHead(status, {'content-type': 'application/json'}).end(JSON.stringify(data));
  try {
    if (req.url === '/ready') return reply({});
    if (req.url === '/verified') return reply({ verified: received }, received ? 200 : 409);
    if (req.url === '/v1/builds/fork-previews') {
      assert.equal(req.headers.authorization, undefined);
      exchanges += 1;
      body = await json(req);
      assert.equal(body.repository, repository);
      assert.match(body.proof, /^[0-9a-f]{64}$/);
      assert.equal(body.run, Number(process.env.GITHUB_RUN_ID));
      assert.equal(body.attempt, Number(process.env.GITHUB_RUN_ATTEMPT));
      const [marker, run, pull] = await Promise.all([
        get(`actions/artifacts/${body.artifact}`),
        get(`actions/runs/${body.run}`),
        get(`pulls/${body.pr}`),
      ]);
      if (!marker) {
        console.log('GitHub REST has not exposed the proof marker yet');
        return reply({ error: { code: 'fork_proof_pending', message: 'Try again' } }, 503);
      }
      console.log(JSON.stringify({
        run: run.id, attempt: run.run_attempt, event: run.event, status: run.status,
        associations: run.pull_requests?.length, artifact: marker.id, bytes: marker.size_in_bytes,
        run_started_at: run.run_started_at, artifact_created_at: marker.created_at,
        matchingHead: marker.workflow_run?.head_sha === run.head_sha,
        matchingHeadRepo: marker.workflow_run?.head_repository_id === run.head_repository?.id,
      }));
      assert.equal(run.event, 'pull_request');
      assert.equal(run.status, 'in_progress');
      assert.equal(run.run_attempt, body.attempt);
      assert.equal(pull.state, 'open');
      for (const repo of [run.repository, run.head_repository, pull.base.repo, pull.head.repo]) assert.equal(repo.private, false);
      assert.equal(pull.head.sha, body.head);
      assert.equal(pull.head.repo.id, run.head_repository.id);
      assert.notEqual(run.repository.id, run.head_repository.id);
      const query = new URLSearchParams({ state: 'open', head: pull.head.label, per_page: '2' });
      const candidates = await get(`pulls?${query}`);
      assert.equal(candidates.length, 1);
      assert.equal(candidates[0].number, body.pr);
      assert.equal(marker.workflow_run.id, body.run);
      assert.equal(marker.workflow_run.repository_id, run.repository.id);
      assert.equal(marker.workflow_run.head_repository_id, run.head_repository.id);
      assert.equal(marker.workflow_run.head_sha, body.head);
      assert.equal(marker.expired, false);
      assert.ok(Date.parse(marker.created_at) >= Date.parse(run.run_started_at));
      assert.ok(Date.now() - Date.parse(marker.created_at) < 120_000);
      assert.ok(marker.size_in_bytes < 1024);
      let commitment = createHash('sha256').update(body.proof).digest('hex');
      assert.ok(marker.name === `visualtests-proof-${body.attempt}-${body.pr}-${body.suite}-${commitment}`, 'marker commitment mismatch');
      return reply({ token });
    }
    assert.ok(req.headers.authorization === `Bearer ${token}`, 'incorrect scoped token');
    const view = {
      id: 'b_1', number: 1, suite: 'pages', commit: body.head, branch: 'pilot', base_branch: 'main',
      pr: body.pr, head_sha: body.head, mode: 'subset', fork_preview: true,
      status: 'pending', error: null, reference_build_id: null,
      shards: 1, shards_registered: [], shards_finalized: [],
      counts: { unchanged: 0, changed: 0, added: 0, removed: 0 },
      review: { approved: 0, rejected: 0 }, diffs_planned: 0, diffs_done: 0,
      created_at: Date.now(), finalized_at: null, completed_at: null,
    };
    if (req.method === 'POST' && req.url === '/v1/builds') {
      const input = await json(req);
      assert.equal(input.mode, 'subset');
      assert.equal(input.screenshots, 1);
      return reply(view, 201);
    }
    if (req.method === 'POST' && req.url === '/v1/builds/b_1/shards/0') {
      const msg = await json(req);
      assert.equal(msg.screenshots.length, 1);
      screenshot = msg.screenshots[0].sha256;
      return reply({ missing: [screenshot] });
    }
    if (req.method === 'PUT' && req.url === '/v1/builds/b_1/packs') {
      const pack = await bytes(req);
      assert.ok(pack.includes(Buffer.from([137,80,78,71,13,10,26,10])), 'pack lacks PNG bytes');
      received = true;
      console.log(`Received screenshot bytes directly in a ${pack.length}-byte pack after ${exchanges} proof request(s)`);
      return reply({ stored: true, images: 1 }, 201);
    }
    const comparison = { ...view, status: 'changes_requested', counts: { ...view.counts, changed: 1 } };
    if (req.method === 'POST' && req.url === '/v1/builds/b_1/shards/0/finalize') {
      assert.ok(received, 'screenshot pack missing');
      return reply({ build: comparison });
    }
    if (req.url === '/v1/builds/b_1') return reply(comparison);
    throw new Error(`Unrecognized endpoint ${req.method} ${req.url}`);
  } catch (error) {
    console.error(error.message);
    return reply({ error: { code: 'forbidden', message: 'Pilot verification failed' }}, 403);
  }
});
server.listen(5368, '127.0.0.1');
