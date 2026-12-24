import { appendFile, mkdtemp, open as open$1, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join, relative, sep } from "node:path";
import { createReadStream } from "node:fs";
import { arrayBuffer } from "node:stream/consumers";
import { execFile } from "node:child_process";
import { setTimeout as setTimeout$1 } from "node:timers/promises";
import { promisify } from "node:util";
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
	const numericValues = Object.values(entries).filter((v) => typeof v === "number");
	return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
}
function joinValues(array, separator = "|") {
	return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
	if (typeof value === "bigint") return value.toString();
	return value;
}
var Cached = class {
	constructor(getter) {
		this._getter = getter;
		this._value = void 0;
	}
	get value() {
		const getter = this._getter;
		if (getter !== void 0) {
			this._value = getter();
			this._getter = void 0;
		}
		return this._value;
	}
};
function cached(getter) {
	return new Cached(getter);
}
function nullish(input) {
	return input === null || input === void 0;
}
function cleanRegex(source) {
	const start = source.startsWith("^") ? 1 : 0;
	const end = source.endsWith("$") ? source.length - 1 : source.length;
	return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
	const ratio = val / step;
	const roundedRatio = Math.round(ratio);
	const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
	if (Math.abs(ratio - roundedRatio) < tolerance) return 0;
	return ratio - roundedRatio;
}
function assignProp(target, prop, value) {
	Object.defineProperty(target, prop, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
}
/**
* Whichever object a def's `shape` currently answers from: the one the caller passed until the first read, the frozen copy after it.
*
* Its keys and descriptors read without invoking anything, which is what lets a discriminated union check its discriminator, and the cycle walk read a shape, without resolving a getter that references the schema being constructed. A def that answers `shape` from an accessor of its own has none.
*/
function rawShape(def) {
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
	return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
	Object.defineProperty(target, key, {
		get() {
			const value = getter();
			assignProp(this, key, value);
			return value;
		},
		enumerable: true,
		configurable: true
	});
}
function putProp(target, key, value) {
	if (key in target) assignProp(target, key, value);
	else target[key] = value;
}
/**
* Copies `keys` of `source`'s shape onto `target`, each value passed through `wrap`.
*
* A key the source has resolved is copied through now, so the derived shape states it outright and nothing has to resolve it to learn what it holds. A key the source still defers stays deferred, and reads back through the source's own `shape`, so it resolves once and both shapes get that one schema.
*/
function mirrorShape(target, source, keys, wrap) {
	const raw = sourceShape(source);
	for (const key of keys) {
		const desc = Object.getOwnPropertyDescriptor(raw, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => {
			const value = source._zod.def.shape[key];
			return wrap ? wrap(value, key) : value;
		});
		else putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
	}
}
function mirrorProps(target, source) {
	for (const key of Reflect.ownKeys(source)) {
		const desc = Object.getOwnPropertyDescriptor(source, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => source[key]);
		else putProp(target, key, desc.value);
	}
}
function mergeDefs(...defs) {
	const mergedDescriptors = {};
	for (const def of defs) {
		const descriptors = Object.getOwnPropertyDescriptors(def);
		Object.assign(mergedDescriptors, descriptors);
	}
	return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
	return JSON.stringify(str);
}
function slugify(input) {
	return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
	return typeof data === "object" && data !== null && !Array.isArray(data);
}
const allowsEval = /* @__PURE__*/ cached(() => {
	if (globalConfig.jitless) return false;
	if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) return false;
	try {
		new Function("");
		return true;
	} catch (_) {
		return false;
	}
});
function isPlainObject(o) {
	if (isObject(o) === false) return false;
	const ctor = o.constructor;
	if (ctor === void 0) return true;
	if (typeof ctor !== "function") return true;
	const prot = ctor.prototype;
	if (isObject(prot) === false) return false;
	if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) return false;
	return true;
}
function shallowClone(o) {
	if (isPlainObject(o)) return { ...o };
	if (Array.isArray(o)) return [...o];
	if (o instanceof Map) return new Map(o);
	if (o instanceof Set) return new Set(o);
	return o;
}
const propertyKeyTypes = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function escapeRegex(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
	const cl = new inst._zod.constr(def ?? inst._zod.def);
	if (!def || params?.parent) cl._zod.parent = inst;
	return cl;
}
function normalizeParams(_params) {
	const params = _params;
	if (!params) return {};
	if (typeof params === "string") return { error: () => params };
	if (params?.message !== void 0) {
		if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
		params.error = params.message;
	}
	delete params.message;
	if (typeof params.error === "string") return {
		...params,
		error: () => params.error
	};
	return params;
}
function stringifyPrimitive(value) {
	if (typeof value === "bigint") return value.toString() + "n";
	if (typeof value === "string") return `"${value}"`;
	return `${value}`;
}
function optionalKeys(shape) {
	return Object.keys(shape).filter((k) => {
		return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
	});
}
const NUMBER_FORMAT_RANGES = /*@__PURE__*/ (() => ({
	safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
	int32: [-0x80000000, 0x7fffffff],
	uint32: [0, 0xffffffff],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
const BIGINT_FORMAT_RANGES = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
	const newShape = {};
	mirrorShape(newShape, schema, maskedKeys(schema, mask));
	return clone(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function maskedKeys(schema, mask) {
	const raw = sourceShape(schema);
	const keys = [];
	for (const key of Reflect.ownKeys(mask)) {
		if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) throw new Error(`Unrecognized key: "${String(key)}"`);
		if (mask[key]) keys.push(key);
	}
	return keys;
}
function omit(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
	const omitted = new Set(maskedKeys(schema, mask));
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
	return clone(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function extend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to extend: expected a plain object");
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) {
		const existingShape = sourceShape(schema);
		for (const key of Reflect.ownKeys(shape)) if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
	mirrorProps(newShape, shape);
	return newShape;
}
function safeExtend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to safeExtend: expected a plain object");
	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
	if (!b?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (a._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	const newShape = {};
	mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
	mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
	return clone(a, mergeDefs(a._zod.def, {
		shape: newShape,
		get catchall() {
			return b._zod.def.catchall;
		},
		checks: b._zod.def.checks ?? []
	}));
}
function partial(Class, schema, mask, name = "partial") {
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({
		type: "optional",
		innerType: value
	})));
	return clone(schema, mergeDefs(schema._zod.def, {
		shape: newShape,
		checks: []
	}));
}
function required(Class, schema, mask) {
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({
		type: "nonoptional",
		innerType: value
	}));
	return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;
	return false;
}
function explicitlyAborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;
	return false;
}
function prefixIssues(path, issues) {
	return issues.map((iss) => {
		var _a;
		(_a = iss).path ?? (_a.path = []);
		iss.path.unshift(path);
		return iss;
	});
}
function unwrapMessage(message) {
	return typeof message === "string" ? message : message?.message;
}
/** The leading size checks of `defChecks` that set an upper bound, each paired with it. */
function sizeCaps(defChecks) {
	const caps = [];
	for (const ch of defChecks ?? []) {
		const d = ch._zod.def;
		if (!/_(length|size)$|_equals$/.test(d.check)) break;
		const max = d.maximum ?? d.length ?? d.size;
		if (max >= 0) caps.push([max, ch]);
	}
	return caps;
}
function attachSchema(issues, start, inst) {
	var _a;
	for (let i = start; i < issues.length; i++) (_a = issues[i]).schema ?? (_a.schema = inst);
}
function finalizeIssue(iss, ctx, config) {
	var _a;
	const traits = iss.inst?._zod?.traits;
	if (traits?.has("$ZodType")) {
		if (traits.has("$ZodCheck")) (_a = iss).schema ?? (_a.schema = iss.inst);
		else iss.schema = iss.inst;
	}
	const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
	const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
	const full = {};
	for (const k of Object.keys(iss)) {
		if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__") continue;
		full[k] = iss[k];
	}
	full.path ?? (full.path = []);
	full.message = message;
	if (ctx?.reportInput) full.input = iss.input;
	return full;
}
const highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
	const units = str.length;
	if (!highSurrogate.test(str)) return units;
	let count = units;
	for (let i = 0; i < units - 1; i++) if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
		count--;
		i++;
	}
	return count;
}
function getLengthableOrigin(input) {
	if (Array.isArray(input)) return "array";
	if (typeof input === "string") return "string";
	return "unknown";
}
function parsedType(data) {
	const t = typeof data;
	switch (t) {
		case "number": return Number.isNaN(data) ? "nan" : "number";
		case "object": {
			if (data === null) return "null";
			if (Array.isArray(data)) return "array";
			const obj = data;
			if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) return obj.constructor.name;
		}
	}
	return t;
}
function issue(...args) {
	const [iss, input, inst] = args;
	if (typeof iss === "string") return {
		message: iss,
		code: "custom",
		input,
		inst
	};
	return { ...iss };
}
/**
* Installs a trait's members on its prototype. Each value builds that member for the instance on first read; the built value shadows the accessor as an own property, so a detached `const { parse } = schema` keeps working.
*
* Call this from a `proto` initializer, which runs once per prototype — never per instance.
*/
function members(proto, table) {
	for (const key in table) {
		const desc = Object.getOwnPropertyDescriptor(table, key);
		if (desc.get) Object.defineProperty(proto, key, {
			...desc,
			enumerable: false
		});
		else defineBound(proto, key, desc.value);
	}
}
/** Shadows a prototype member with an own value, so a getter that builds from the instance runs once. */
function own(inst, key, value, enumerable = true) {
	Object.defineProperty(inst, key, {
		configurable: true,
		writable: true,
		enumerable,
		value
	});
	return value;
}
/** Like {@link own}, for a member that was never an own data property and has to stay out of `Object.keys`. */
function hide(inst, key, value) {
	return own(inst, key, value, false);
}
/** Adds members a table derives from the instance: each builds on first read and shadows as own data, and assignment shadows the same way, as when these were own properties. */
/* @__NO_SIDE_EFFECTS__ */
function derived(computes, table) {
	for (const key in computes) {
		const compute = computes[key];
		Object.defineProperty(table, key, {
			configurable: true,
			enumerable: true,
			get() {
				return own(this, key, compute(this));
			},
			set(value) {
				own(this, key, value);
			}
		});
	}
	return table;
}
function defineBound(proto, key, fn) {
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			return this == null ? fn : own(this, key, fn.bind(this));
		},
		set(value) {
			own(this, key, value);
		}
	});
}
/** Returns the prototype to install on, or `undefined` if this group is already installed on it. */
function claim(inst, sentinel) {
	const proto = Object.getPrototypeOf(inst);
	return sentinel in proto ? void 0 : proto;
}
let installing;
let broke = false;
const breaker = {
	configurable: true,
	get() {
		broke = true;
	}
};
/**
* Installs a lazily-derived internal on the `_zod` prototype of `inst`'s
* constructor, computed from the internals object itself and cached there on
* first read. One accessor per constructor rather than one per instance.
*/
function defineLazyInternal(inst, key, compute) {
	const proto = Object.getPrototypeOf(inst._zod);
	if (key in proto && installing !== inst._zod) {
		installing = void 0;
		return;
	}
	installing = inst._zod;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			Object.defineProperty(this, key, breaker);
			const outer = broke;
			broke = false;
			try {
				const value = compute(this);
				if (broke) delete this[key];
				else Object.defineProperty(this, key, {
					configurable: true,
					writable: true,
					value
				});
				broke = broke || outer;
				return value;
			} catch (err) {
				delete this[key];
				broke = broke || outer;
				throw err;
			}
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				value
			});
		}
	});
}
/**
* Installs `key` on `inst`'s prototype, computed by `make` on first read and cached there as an own
* data property. One accessor per constructor rather than one per instance, because an own accessor
* puts every instance after the first into v8 dictionary mode. The key doubles as the sentinel.
*/
function installLazyProp(inst, key, make, enumerable) {
	const proto = claim(inst, key);
	if (!proto) return;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			const desc = {
				configurable: true,
				writable: true,
				enumerable,
				value: void 0
			};
			Object.defineProperty(this, key, desc);
			desc.value = make(this);
			Object.defineProperty(this, key, desc);
			return desc.value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				enumerable,
				value
			});
		}
	});
}
/** Marks the thunk `_catch` synthesises for a constant catch value. `Function.length` cannot tell that thunk from a user callback — rest and defaulted parameters both report arity 0 — and a user callback reads `ctx.error`, whose issues only finalize correctly against the caller's per-parse error map. Provenance can say what arity cannot. A plain string key rather than `Symbol.for`, whose call at module scope no bundler can prove pure — the same shape that anchored `urlCanParse` into every build. */
const CONSTANT_CATCH = "~constantCatch";
/** Wraps a constant catch value in a thunk tagged with {@link CONSTANT_CATCH}. */
function constantCatch(value) {
	const fn = () => value;
	fn[CONSTANT_CATCH] = true;
	return fn;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/core.js
var _a$1;
const _zodDesc = {
	value: void 0,
	enumerable: false
};
let _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
	const E = _E;
	if (E) {
		const saved = E.stackTraceLimit;
		if (typeof saved === "number") {
			try {
				E.stackTraceLimit = 0;
			} catch {
				_E = null;
				return new Definition();
			}
			try {
				return new Definition();
			} finally {
				E.stackTraceLimit = saved;
			}
		}
	}
	return new Definition();
}
/* @__NO_SIDE_EFFECTS__ */
function $constructor(name, initializer, proto, params) {
	const zodProto = {};
	function Internals(def) {
		this.def = def;
		this.constr = _;
		this.traits = /* @__PURE__ */ new Set();
	}
	Internals.prototype = zodProto;
	const protoMembers = proto;
	const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
	function init(inst, def) {
		if (!inst._zod) {
			_zodDesc.value = new Internals(def);
			try {
				Object.defineProperty(inst, "_zod", _zodDesc);
			} finally {
				_zodDesc.value = void 0;
			}
		} else if (inst._zod.traits.has(name)) return;
		inst._zod.traits.add(name);
		initializer(inst, def);
		if (initialized) {
			const own = Object.getPrototypeOf(inst);
			const ctorProto = inst._zod.constr.prototype;
			let up = own;
			while (up && up !== ctorProto) up = Object.getPrototypeOf(up);
			const target = up ?? own;
			if (!initialized.has(target)) {
				initialized.add(target);
				members(target, protoMembers);
			}
		}
		const proto = _.prototype;
		for (const k in proto) {
			if (!Object.prototype.hasOwnProperty.call(proto, k)) continue;
			if (!(k in inst)) inst[k] = proto[k].bind(inst);
		}
	}
	const Parent = params?.Parent ?? Object;
	class Definition extends Parent {}
	Object.defineProperty(Definition, "name", { value: name });
	function _(def) {
		const inst = params?.Parent ? newError(Definition) : this;
		init(inst, def);
		const deferred = inst._zod.deferred;
		if (deferred) {
			for (const fn of deferred) fn();
			inst._zod.deferred = void 0;
		}
		const pp = globalThis.__zod_globalConfig?.postProcessor;
		if (pp) pp(inst);
		return inst;
	}
	Object.defineProperty(_, "init", { value: init });
	Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {
		if (params?.Parent && inst instanceof params.Parent) return true;
		return inst?._zod?.traits?.has(name);
	} });
	Object.defineProperty(_, "name", { value: name });
	return _;
}
var $ZodAsyncError = class extends Error {
	constructor() {
		super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
	}
};
var $ZodEncodeError = class extends Error {
	constructor(name) {
		super(`Encountered unidirectional transform during encode: ${name}`);
		this.name = "ZodEncodeError";
	}
};
(_a$1 = globalThis).__zod_globalConfig ?? (_a$1.__zod_globalConfig = {});
const globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
	if (newConfig) Object.assign(globalConfig, newConfig);
	return globalConfig;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/errors.js
function _getMessage() {
	const internals = this._zod;
	internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
	return internals.message;
}
function _setMessage(value) {
	this._zod.message = value;
}
const _messageDesc = {
	get: _getMessage,
	set: _setMessage,
	enumerable: true,
	configurable: true
};
const _issuesDesc = {
	value: void 0,
	enumerable: false
};
const _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
const initializer$1 = (inst, def) => {
	inst.name = "$ZodError";
	_issuesDesc.value = def;
	Object.defineProperty(inst, "issues", _issuesDesc);
	_issuesDesc.value = void 0;
	Object.defineProperty(inst, "message", _messageDesc);
	const proto = Object.getPrototypeOf(inst);
	if (!_installedToString.has(proto)) {
		_installedToString.add(proto);
		Object.defineProperty(proto, "toString", {
			configurable: true,
			enumerable: false,
			get() {
				const value = () => this.message;
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
				return value;
			},
			set(value) {
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
			}
		});
	}
};
const $ZodError = /* @__PURE__ */ $constructor("$ZodError", initializer$1);
/** Get-or-create `obj[key]` as an own data property. A path segment naming an inherited member
* ("toString", "constructor") would otherwise read through to the prototype, and assigning
* "__proto__" would hit the setter instead of creating a key. */
function node(obj, key, make) {
	if (!Object.prototype.hasOwnProperty.call(obj, key)) {
		if (key === "__proto__") Object.defineProperty(obj, key, {
			value: make(),
			writable: true,
			enumerable: true,
			configurable: true
		});
		else obj[key] = make();
	}
	return obj[key];
}
function flattenError(error, mapper = (issue) => issue.message) {
	const fieldErrors = {};
	const formErrors = [];
	for (const sub of error.issues) if (sub.path.length > 0) node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
	else formErrors.push(mapper(sub));
	return {
		formErrors,
		fieldErrors
	};
}
function formatError(error, mapper = (issue) => issue.message) {
	const fieldErrors = { _errors: [] };
	const processError = (error, path = []) => {
		for (const issue of error.issues) if (issue.code === "invalid_union" && issue.errors.length) issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
		else if (issue.code === "invalid_key") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else if (issue.code === "invalid_element") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else {
			const fullpath = [...path, ...issue.path];
			if (fullpath.length === 0) fieldErrors._errors.push(mapper(issue));
			else {
				let curr = fieldErrors;
				let i = 0;
				while (i < fullpath.length) {
					const el = fullpath[i];
					const terminal = i === fullpath.length - 1;
					if (el === "_errors") {
						if (terminal) curr._errors.push(mapper(issue));
						i++;
						continue;
					}
					if (!Object.prototype.hasOwnProperty.call(curr, el)) Object.defineProperty(curr, el, {
						value: { _errors: [] },
						enumerable: true,
						writable: true,
						configurable: true
					});
					const node = curr[el];
					if (terminal) node._errors.push(mapper(issue));
					curr = node;
					i++;
				}
			}
		}
	};
	processError(error);
	return fieldErrors;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
	return {
		callee: params?.callee ?? callee,
		Err: params?.Err
	};
}
const _parse = (_Err) => {
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: false
		} : { async: false };
		const result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) throw new $ZodAsyncError();
		if (result.issues.length) {
			const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, _params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
const _parseAsync = (_Err) => {
	const fn = async (schema, value, _ctx, params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: true
		} : { async: true };
		let result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) result = await result;
		if (result.issues.length) {
			const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
const _safeParse = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: false
	} : { async: false };
	const result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
function failure(Err, issues, ctx) {
	let error;
	return {
		success: false,
		get error() {
			if (!error) {
				error = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
				issues = void 0;
				ctx = void 0;
			}
			return error;
		},
		set error(e) {
			error = e;
			issues = void 0;
			ctx = void 0;
		}
	};
}
const _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true
	} : { async: true };
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
const COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
const COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
const validate = ((schema, value, _ctx) => {
	const validator = schema._zod.bag.validator;
	if (validator !== void 0) {
		if (validator(value) !== COMPILE_INVALID) return true;
		if (validator.definite === true && _ctx === void 0) return false;
	}
	return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
	const ctx = _ctx ? {
		..._ctx,
		async: false,
		abortEarly: true
	} : {
		async: false,
		abortEarly: true
	};
	const fallbackRun = schema._zod.bag.fallbackRun;
	let result;
	if (fallbackRun) {
		ctx[COMPILE_FALLBACK] = true;
		result = fallbackRun({
			value,
			issues: []
		}, ctx);
	} else result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length === 0;
}
const validateAsync$1 = async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true,
		abortEarly: true
	} : {
		async: true,
		abortEarly: true
	};
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length === 0;
};
const _encode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return parse(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _decode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		return parse(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _encodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _decodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _safeEncode = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParse(_Err)(schema, value, ctx);
};
const _safeDecode = (_Err) => (schema, value, _ctx) => {
	return _safeParse(_Err)(schema, value, _ctx);
};
const _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParseAsync(_Err)(schema, value, ctx);
};
const _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
	return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/regexes.js
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
const cuid = /^[cC][0-9a-z]{6,}$/;
const cuid2 = /^[0-9a-z]+$/;
const ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
const xid = /^[0-9a-vA-V]{20}$/;
const ksuid = /^[A-Za-z0-9]{27}$/;
const nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
	return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
/** ISO 8601-1 duration regex. Does not support the 8601-2 extensions like negative durations or fractional/negative components. */
const duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
/** A regex for any UUID-like identifier: 8-4-4-4-12 hex pattern */
const guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
/** Returns a regex for validating an RFC 9562/4122 UUID.
*
* @param version Optionally specify a version 1-8. If no version is specified, all versions are supported. */
const uuid$1 = (version) => {
	if (!version) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
	return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
/** Practical email validation */
const email$1 = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
const _emoji$1 = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
	return new RegExp(_emoji$1, "u");
}
const ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
const ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
const cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
const cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
const base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
const base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
const httpProtocol = /^https?$/;
const e164 = /^\+[1-9]\d{6,14}$/;
const dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
/** Anchors a pattern source. The interpolation lives here rather than at the call site because
* esbuild will not drop a `@__PURE__` call whose own argument interpolates a variable, but it
* will drop `anchor(dateSource)`. Keeping it inline pinned `date` into every bundle. */
function anchor(source) {
	return new RegExp(`^${source}$`);
}
const date = /*@__PURE__*/ anchor(dateSource);
function timeSource(args) {
	const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
	return typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function time(args) {
	return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
	const opts = ["Z"];
	if (args.offset) opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
	const qualified = `${timeSource({
		precision: args.precision,
		seconds: true
	})}(?:${opts.join("|")})`;
	const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
	return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
const anyString = /^[\s\S]{0,}$/;
const integer = /^-?\d+$/;
const number$2 = /^-?\d+(?:\.\d+)?$/;
const boolean$1 = /^(?:true|false)$/i;
const _undefined$2 = /^undefined$/i;
const lowercase = /^[^A-Z]*$/;
const uppercase = /^[^a-z]*$/;
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/checks.js
const $ZodCheck = /*@__PURE__*/ $constructor("$ZodCheck", (inst, def) => {
	var _a;
	inst._zod ?? (inst._zod = {});
	inst._zod.def = def;
	(_a = inst._zod).onattach ?? (_a.onattach = []);
});
/** Default `when` for length-based checks: run only on non-nullish values with a `length`. */
const _whenHasLength = (payload) => {
	const val = payload.value;
	return !nullish(val) && val.length !== void 0;
};
const numericOriginMap = {
	number: "number",
	bigint: "bigint",
	object: "date"
};
const $ZodCheckLessThan = /*@__PURE__*/ $constructor("$ZodCheckLessThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value <= def.value : payload.value < def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_big",
			maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckGreaterThan = /*@__PURE__*/ $constructor("$ZodCheckGreaterThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value >= def.value : payload.value > def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_small",
			minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMultipleOf = /*@__PURE__*/ $constructor("$ZodCheckMultipleOf", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		if (typeof payload.value !== typeof def.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
		if (typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0) return;
		payload.issues.push({
			origin: typeof payload.value,
			code: "not_multiple_of",
			divisor: def.value,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckNumberFormat = /*@__PURE__*/ $constructor("$ZodCheckNumberFormat", (inst, def) => {
	$ZodCheck.init(inst, def);
	def.format = def.format || "float64";
	const isInt = def.format?.includes("int");
	const origin = isInt ? "int" : "number";
	const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
	inst._zod.check = (payload) => {
		const input = payload.value;
		if (isInt) {
			if (!Number.isInteger(input)) {
				payload.issues.push({
					expected: origin,
					format: def.format,
					code: "invalid_type",
					continue: false,
					input,
					inst
				});
				return;
			}
			if (!Number.isSafeInteger(input)) {
				if (input > 0) payload.issues.push({
					input,
					code: "too_big",
					maximum: Number.MAX_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				else payload.issues.push({
					input,
					code: "too_small",
					minimum: Number.MIN_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				return;
			}
		}
		if (input < minimum) payload.issues.push({
			origin: "number",
			input,
			code: "too_small",
			minimum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
		if (input > maximum) payload.issues.push({
			origin: "number",
			input,
			code: "too_big",
			maximum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMaxLength = /*@__PURE__*/ $constructor("$ZodCheckMaxLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units > def.maximum ? codePointLength(input) : units) <= def.maximum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_big",
			maximum: def.maximum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMinLength = /*@__PURE__*/ $constructor("$ZodCheckMinLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units) >= def.minimum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_small",
			minimum: def.minimum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckLengthEquals = /*@__PURE__*/ $constructor("$ZodCheckLengthEquals", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
		if (length === def.length) return;
		const origin = getLengthableOrigin(input);
		const tooBig = length > def.length;
		payload.issues.push({
			origin,
			...tooBig ? {
				code: "too_big",
				maximum: def.length
			} : {
				code: "too_small",
				minimum: def.length
			},
			inclusive: true,
			exact: true,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckStringFormat = /*@__PURE__*/ $constructor("$ZodCheckStringFormat", (inst, def) => {
	var _a, _b;
	$ZodCheck.init(inst, def);
	if (def.pattern) (_a = inst._zod).check ?? (_a.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: def.format,
			input: payload.value,
			...def.pattern ? { pattern: def.pattern.toString() } : {},
			inst,
			continue: !def.abort
		});
	});
	else (_b = inst._zod).check ?? (_b.check = () => {});
});
const $ZodCheckRegex = /*@__PURE__*/ $constructor("$ZodCheckRegex", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: payload.value,
			pattern: def.pattern.toString(),
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckLowerCase = /*@__PURE__*/ $constructor("$ZodCheckLowerCase", (inst, def) => {
	def.pattern ?? (def.pattern = lowercase);
	$ZodCheckStringFormat.init(inst, def);
});
const $ZodCheckUpperCase = /*@__PURE__*/ $constructor("$ZodCheckUpperCase", (inst, def) => {
	def.pattern ?? (def.pattern = uppercase);
	$ZodCheckStringFormat.init(inst, def);
});
const $ZodCheckIncludes = /*@__PURE__*/ $constructor("$ZodCheckIncludes", (inst, def) => {
	$ZodCheck.init(inst, def);
	const escapedRegex = escapeRegex(def.includes);
	def.pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
	inst._zod.check = (payload) => {
		if (payload.value.includes(def.includes, def.position)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: def.includes,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckStartsWith = /*@__PURE__*/ $constructor("$ZodCheckStartsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.check = (payload) => {
		if (payload.value.startsWith(def.prefix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: def.prefix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckEndsWith = /*@__PURE__*/ $constructor("$ZodCheckEndsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.check = (payload) => {
		if (payload.value.endsWith(def.suffix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: def.suffix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckOverwrite = /*@__PURE__*/ $constructor("$ZodCheckOverwrite", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		payload.value = def.tx(payload.value);
	};
});
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/doc.js
var Doc = class {
	constructor(args = [], closed = {}) {
		this.content = [];
		this.indent = 0;
		this.args = args;
		this.closed = closed;
	}
	indented(fn) {
		this.indent += 1;
		try {
			fn(this);
		} finally {
			this.indent -= 1;
		}
	}
	write(arg) {
		if (typeof arg === "function") {
			arg(this, { execution: "sync" });
			arg(this, { execution: "async" });
			return;
		}
		const lines = arg.split("\n").filter((x) => x);
		const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
		const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
		for (const line of dedented) this.content.push(line);
	}
	compile() {
		const F = Function;
		const content = this?.content ?? [``];
		return new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${content.join("\n")}\n};`)(...Object.values(this.closed));
	}
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/versions.js
const version$1 = {
	major: 4,
	minor: 6,
	patch: 7
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/schemas.js
const $ZodType = /*@__PURE__*/ $constructor("$ZodType", (inst, def) => {
	var _a;
	inst ?? (inst = {});
	inst._zod.def = def;
	inst._zod.bag = inst._zod.bag || {};
	inst._zod.version = version$1;
	const defChecks = inst._zod.def.checks;
	const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
	for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);
	if (checks.length === 0) {
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred?.push(() => {
			inst._zod.run = inst._zod.parse;
		});
	} else {
		const runChecks = (payload, checks, ctx) => {
			if (payload.memo) return payload;
			let isAborted = aborted(payload);
			let asyncResult;
			for (const ch of checks) {
				if (ch._zod.def.when) {
					if (explicitlyAborted(payload)) continue;
					if (!ch._zod.def.when(payload)) continue;
				} else if (isAborted) continue;
				const currLen = payload.issues.length;
				const _ = ch._zod.check(payload);
				if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError();
				if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
					await _;
					if (payload.issues.length === currLen) return;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				});
				else {
					if (payload.issues.length === currLen) continue;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				}
			}
			if (asyncResult) return asyncResult.then(() => {
				return payload;
			});
			return payload;
		};
		const handleCanaryResult = (canary, payload, ctx) => {
			if (aborted(canary)) {
				canary.aborted = true;
				return canary;
			}
			const checkResult = runChecks(payload, checks, ctx);
			if (checkResult instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
			}
			return inst._zod.parse(checkResult, ctx);
		};
		inst._zod.run = (payload, ctx) => {
			if (ctx.skipChecks) return inst._zod.parse(payload, ctx);
			if (ctx.direction === "backward") {
				const canary = inst._zod.parse({
					value: payload.value,
					issues: []
				}, {
					...ctx,
					skipChecks: true
				});
				if (canary instanceof Promise) return canary.then((canary) => {
					return handleCanaryResult(canary, payload, ctx);
				});
				return handleCanaryResult(canary, payload, ctx);
			}
			const result = inst._zod.parse(payload, ctx);
			if (result instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return result.then((result) => runChecks(result, checks, ctx));
			}
			return runChecks(result, checks, ctx);
		};
	}
}, {
	get "~standard"() {
		return hide(this, "~standard", standardProps(this));
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	}
});
/** The Standard Schema surface for `inst`. Shared so wrappers can extend it without forcing it. */
const toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync(inst, value) {
	const ctx = { async: true };
	return toStandardResult(await inst._zod.run({
		value,
		issues: []
	}, ctx), ctx);
}
function standardProps(inst) {
	return {
		validate: (value) => {
			const ctx = { async: false };
			try {
				const r = inst._zod.run({
					value,
					issues: []
				}, ctx);
				if (!(r instanceof Promise)) return toStandardResult(r, ctx);
			} catch (_) {}
			return validateAsync(inst, value);
		},
		vendor: "zod",
		version: 1
	};
}
const $ZodString = /*@__PURE__*/ $constructor("$ZodString", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = def.pattern ?? anyString;
	inst._zod.parse = (payload, _) => {
		if (def.coerce) try {
			payload.value = String(payload.value);
		} catch (_) {}
		if (typeof payload.value === "string") return payload;
		payload.issues.push({
			expected: "string",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
const $ZodStringFormat = /*@__PURE__*/ $constructor("$ZodStringFormat", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	$ZodString.init(inst, def);
});
const $ZodGUID = /*@__PURE__*/ $constructor("$ZodGUID", (inst, def) => {
	def.pattern ?? (def.pattern = guid);
	$ZodStringFormat.init(inst, def);
});
const $ZodUUID = /*@__PURE__*/ $constructor("$ZodUUID", (inst, def) => {
	if (def.version) {
		const v = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[def.version];
		if (v === void 0) throw new Error(`Invalid UUID version: "${def.version}"`);
		def.pattern ?? (def.pattern = uuid$1(v));
	} else def.pattern ?? (def.pattern = uuid$1());
	$ZodStringFormat.init(inst, def);
});
const $ZodEmail = /*@__PURE__*/ $constructor("$ZodEmail", (inst, def) => {
	def.pattern ?? (def.pattern = email$1);
	$ZodStringFormat.init(inst, def);
});
function canParseURL(input) {
	try {
		if (typeof URL !== "undefined" && typeof URL.canParse === "function") return URL.canParse(input);
		new URL(input);
		return true;
	} catch {
		return false;
	}
}
function validateURL(trimmed, def) {
	if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) return canParseURL(trimmed) || 2;
	return parseURLObject(trimmed, def);
}
/** Parses a URL while preserving the non-normalizing HTTP guard. */
function parseURLObject(trimmed, def) {
	if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) return 1;
	try {
		if (typeof URL !== "undefined") {
			const URLStatic = URL;
			if (typeof URLStatic.parse === "function") return URLStatic.parse(trimmed) ?? 2;
		}
		return new URL(trimmed);
	} catch {
		return 2;
	}
}
const asciiTabOrNewline = /[\t\n\r]/g;
/** The URL parser deletes every ASCII tab, LF and CR from its input before it parses, so `new URL("https://exa\nmple.com")` reports on `example.com`. Applying the same deletion to the returned value closes the half of that divergence which can move the host; the parser's other rewrite, stripping C0 controls at the edges, cannot. */
function stripTabAndNewline(value) {
	return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
	hostname.lastIndex = 0;
	return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
	protocol.lastIndex = 0;
	return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
const $ZodURL = /*@__PURE__*/ $constructor("$ZodURL", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		try {
			const trimmed = payload.value.trim();
			const url = validateURL(trimmed, def);
			if (url === 1) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === 2) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === true) {
				payload.value = stripTabAndNewline(trimmed);
				return;
			}
			if (def.hostname && !urlHostnameOk(url, def.hostname)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: def.hostname.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			if (def.protocol && !urlProtocolOk(url, def.protocol)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: def.protocol.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
			return;
		} catch (_) {
			payload.issues.push({
				code: "invalid_format",
				format: "url",
				input: payload.value,
				inst,
				continue: !def.abort
			});
		}
	};
});
const $ZodEmoji = /*@__PURE__*/ $constructor("$ZodEmoji", (inst, def) => {
	def.pattern ?? (def.pattern = emoji());
	$ZodStringFormat.init(inst, def);
});
const $ZodNanoID = /*@__PURE__*/ $constructor("$ZodNanoID", (inst, def) => {
	if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1)) throw new Error(`Invalid nanoid length: ${def.length}`);
	def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length));
	$ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
const $ZodCUID = /*@__PURE__*/ $constructor("$ZodCUID", (inst, def) => {
	def.pattern ?? (def.pattern = cuid);
	$ZodStringFormat.init(inst, def);
});
const $ZodCUID2 = /*@__PURE__*/ $constructor("$ZodCUID2", (inst, def) => {
	def.pattern ?? (def.pattern = cuid2);
	$ZodStringFormat.init(inst, def);
});
const $ZodULID = /*@__PURE__*/ $constructor("$ZodULID", (inst, def) => {
	def.pattern ?? (def.pattern = ulid);
	$ZodStringFormat.init(inst, def);
});
const $ZodXID = /*@__PURE__*/ $constructor("$ZodXID", (inst, def) => {
	def.pattern ?? (def.pattern = xid);
	$ZodStringFormat.init(inst, def);
});
const $ZodKSUID = /*@__PURE__*/ $constructor("$ZodKSUID", (inst, def) => {
	def.pattern ?? (def.pattern = ksuid);
	$ZodStringFormat.init(inst, def);
});
const $ZodISODateTime = /*@__PURE__*/ $constructor("$ZodISODateTime", (inst, def) => {
	def.pattern ?? (def.pattern = datetime(def));
	$ZodStringFormat.init(inst, def);
});
const $ZodISODate = /*@__PURE__*/ $constructor("$ZodISODate", (inst, def) => {
	def.pattern ?? (def.pattern = date);
	$ZodStringFormat.init(inst, def);
});
const $ZodISOTime = /*@__PURE__*/ $constructor("$ZodISOTime", (inst, def) => {
	def.pattern ?? (def.pattern = time(def));
	$ZodStringFormat.init(inst, def);
});
const $ZodISODuration = /*@__PURE__*/ $constructor("$ZodISODuration", (inst, def) => {
	def.pattern ?? (def.pattern = duration);
	$ZodStringFormat.init(inst, def);
});
const $ZodIPv4 = /*@__PURE__*/ $constructor("$ZodIPv4", (inst, def) => {
	def.pattern ?? (def.pattern = ipv4);
	$ZodStringFormat.init(inst, def);
});
/** An IPv6 address is written with hex digits, colons and dots, and nothing else. The guard is what makes the check below an IPv6 check: `new URL("http://[...]")` parses an authority, not an address, so `@` and `\` re-delimit it and `"::@1\\"` validates against the host `0.0.0.1`. The URL parser also deletes ASCII tab, LF and CR rather than failing, which is how `"::1\n"` validated as `::1`. */
const ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
	if (!ipv6Alphabet.test(value)) return false;
	return canParseURL(`http://[${value}]`);
}
const $ZodIPv6 = /*@__PURE__*/ $constructor("$ZodIPv6", (inst, def) => {
	def.pattern ?? (def.pattern = ipv6);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidIPv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCIDRv4 = /*@__PURE__*/ $constructor("$ZodCIDRv4", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv4);
	$ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
	const parts = value.split("/");
	if (parts.length !== 2) return false;
	const [address, prefix] = parts;
	if (!prefix) return false;
	const prefixNum = Number(prefix);
	if (`${prefixNum}` !== prefix) return false;
	if (prefixNum < 0 || prefixNum > 128) return false;
	return isValidIPv6(address);
}
const $ZodCIDRv6 = /*@__PURE__*/ $constructor("$ZodCIDRv6", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv6);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidCIDRv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
function isValidBase64(data) {
	if (data === "") return true;
	if (/\s/.test(data)) return false;
	if (data.length % 4 !== 0) return false;
	try {
		atob(data);
		return true;
	} catch {
		return false;
	}
}
const base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
const $ZodBase64 = /*@__PURE__*/ $constructor("$ZodBase64", (inst, def) => {
	def.pattern ?? (def.pattern = base64Charset);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
	if (!base64urlCharset.test(data)) return false;
	const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
	return isValidBase64(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
}
const $ZodBase64URL = /*@__PURE__*/ $constructor("$ZodBase64URL", (inst, def) => {
	def.pattern ?? (def.pattern = base64urlCharset);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64URL(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodE164 = /*@__PURE__*/ $constructor("$ZodE164", (inst, def) => {
	def.pattern ?? (def.pattern = e164);
	$ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
	try {
		const tokensParts = token.split(".");
		if (tokensParts.length !== 3) return false;
		const [header] = tokensParts;
		if (!header) return false;
		const parsedHeader = JSON.parse(atob(header));
		if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT") return false;
		if (!parsedHeader.alg) return false;
		if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm)) return false;
		return true;
	} catch {
		return false;
	}
}
const $ZodJWT = /*@__PURE__*/ $constructor("$ZodJWT", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidJWT(payload.value, def.alg)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodNumber = /*@__PURE__*/ $constructor("$ZodNumber", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = number$2;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Number(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) return payload;
		const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
		payload.issues.push({
			expected: "number",
			code: "invalid_type",
			input,
			inst,
			...received ? { received } : {}
		});
		return payload;
	};
});
const $ZodNumberFormat = /*@__PURE__*/ $constructor("$ZodNumberFormat", (inst, def) => {
	$ZodCheckNumberFormat.init(inst, def);
	$ZodNumber.init(inst, def);
});
const $ZodBoolean = /*@__PURE__*/ $constructor("$ZodBoolean", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = boolean$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Boolean(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "boolean") return payload;
		payload.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
const $ZodUndefined = /*@__PURE__*/ $constructor("$ZodUndefined", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = _undefined$2;
	inst._zod.values = /* @__PURE__ */ new Set([void 0]);
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (typeof input === "undefined") return payload;
		payload.issues.push({
			expected: "undefined",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
const $ZodUnknown = /*@__PURE__*/ $constructor("$ZodUnknown", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload) => payload;
});
const $ZodNever = /*@__PURE__*/ $constructor("$ZodNever", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _ctx) => {
		payload.issues.push({
			expected: "never",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
function capSize(inst, size) {
	const caps = sizeCaps(inst._zod.def.checks);
	if (!caps.length) return;
	const cap = Math.min(...caps.map((c) => c[0]));
	const parse = inst._zod.parse;
	inst._zod.parse = (payload, ctx) => {
		const n = size(payload.value);
		if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
			for (const [max, ch] of sizeCaps(inst._zod.def.checks)) if (n > max && ch._zod.def.when(payload)) {
				const start = payload.issues.length;
				ch._zod.check(payload);
				payload.issues[start].continue = false;
				attachSchema(payload.issues, start, inst);
				return payload;
			}
		}
		return parse(payload, ctx);
	};
}
const arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
	final.value[index] = result.value;
}
const $ZodArray = /*@__PURE__*/ $constructor("$ZodArray", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				expected: "array",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
		const proms = [];
		const abortEarly = ctx?.abortEarly;
		for (let i = 0; i < input.length; i++) {
			const item = input[i];
			const result = def.element._zod.run({
				value: item,
				issues: []
			}, ctx);
			if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult(result, payload, i)));
			else {
				handleArrayResult(result, payload, i);
				if (abortEarly && result.issues.length !== 0 && aborted(result)) break;
			}
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
	capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
	const isPresent = key in input;
	const isOptionalOut = optout === "optional";
	if (!isPresent && isOptionalOut && optin === "optional") return;
	if (result.issues.length) {
		if (optin !== void 0 && isOptionalOut && !isPresent) return;
		final.issues.push(...prefixIssues(key, result.issues));
	}
	if (!isPresent && optin === void 0) {
		if (!result.issues.length) final.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [key]
		});
		return;
	}
	if (result.value === void 0) {
		if (isPresent || optin === "defaulted" && !isOptionalOut) final.value[key] = void 0;
	} else final.value[key] = result.value;
}
const NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
	const keys = Object.keys(def.shape);
	const ownSymbols = Object.getOwnPropertySymbols(def.shape);
	const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
	const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
	for (const k of allKeys) if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
	const okeys = optionalKeys(def.shape);
	return {
		...def,
		allKeys,
		symbolKeys,
		keySet: new Set(keys),
		numKeys: keys.length,
		optionalKeys: new Set(okeys)
	};
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
	const unrecognized = [];
	const keySet = def.keySet;
	const _catchall = def.catchall._zod;
	const t = _catchall.def.type;
	const optin = _catchall.optin;
	const optout = _catchall.optout;
	let seen = 0;
	for (const key in input) {
		if (abortEarly && payload.issues.length !== seen) {
			if (aborted(payload, seen)) break;
			seen = payload.issues.length;
		}
		if (keySet.has(key)) continue;
		if (key === "__proto__") {
			if (t === "never") unrecognized.push(key);
			continue;
		}
		if (t === "never") {
			unrecognized.push(key);
			continue;
		}
		const r = _catchall.run({
			value: input[key],
			issues: []
		}, ctx);
		if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
		else handlePropertyResult(r, payload, key, input, optin, optout);
	}
	if (unrecognized.length) payload.issues.push({
		code: "unrecognized_keys",
		keys: unrecognized,
		input,
		inst,
		continue: true
	});
	if (!proms.length) return payload;
	return Promise.all(proms).then(() => {
		return payload;
	});
}
const $ZodObject = /*@__PURE__*/ $constructor("$ZodObject", (inst, def) => {
	$ZodType.init(inst, def);
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	const sh = desc?.get ? desc.get.raw : def.shape ?? {};
	if (sh) {
		const get = () => {
			const newSh = { ...sh };
			Object.defineProperty(def, "shape", { value: newSh });
			get.raw = newSh;
			return newSh;
		};
		get.raw = sh;
		Object.defineProperty(def, "shape", { get });
	}
	const _normalized = cached(() => normalizeDef(def));
	defineLazyInternal(inst, "propValues", (zod) => {
		const shape = zod.def.shape;
		const propValues = {};
		for (const key in shape) {
			const field = shape[key]._zod;
			if (field.values) {
				if (!Object.prototype.hasOwnProperty.call(propValues, key)) assignProp(propValues, key, /* @__PURE__ */ new Set());
				for (const v of field.values) propValues[key].add(v);
				if (field.optin !== void 0) propValues[key].add(void 0);
			}
		}
		return propValues;
	});
	const isObject$1 = isObject;
	const catchall = def.catchall;
	let value;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$1(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
		const proms = [];
		const shape = value.shape;
		const abortEarly = ctx?.abortEarly;
		let seen = payload.issues.length;
		for (const key of value.allKeys) {
			if (abortEarly && payload.issues.length !== seen) {
				if (aborted(payload, seen)) break;
				seen = payload.issues.length;
			}
			if (key === "__proto__") continue;
			const el = shape[key];
			const optin = el._zod.optin;
			const optout = el._zod.optout;
			const r = el._zod.run({
				value: input[key],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
			else handlePropertyResult(r, payload, key, input, optin, optout);
		}
		if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;
		return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
	};
});
const $ZodObjectJIT = /*@__PURE__*/ $constructor("$ZodObjectJIT", (inst, def) => {
	$ZodObject.init(inst, def);
	const superParse = inst._zod.parse;
	const _normalized = cached(() => normalizeDef(def));
	const memo = globalConfig.memoizer;
	const generateFastpass = (shape) => {
		const normalized = _normalized.value;
		const syms = normalized.symbolKeys;
		const doc = new Doc(["payload", "ctx"], {
			shape,
			inst,
			memo,
			syms
		});
		const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
		const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		doc.write(`const input = payload.value;`);
		const ids = Object.create(null);
		let counter = 0;
		for (const key of normalized.allKeys) ids[key] = `key_${counter++}`;
		doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
		for (const key of normalized.allKeys) {
			if (key === "__proto__") continue;
			const id = ids[key];
			const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
			const isPresent = `${k} in input`;
			const schema = shape[key];
			const optin = schema?._zod?.optin;
			const isOptionalIn = optin !== void 0;
			const isOptionalOut = schema?._zod?.optout === "optional";
			doc.write(`const ${id} = ${parseStr(k)};`);
			if (isOptionalIn && isOptionalOut) {
				const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
				doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
			} else if (!isOptionalIn) doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
			else {
				doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
				if (optin === "defaulted") doc.write(`newResult[${k}] = ${id}.value;`);
				else doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
			}
		}
		doc.write(`payload.value = newResult;`);
		doc.write(`return payload;`);
		return doc.compile();
	};
	let fastpass;
	const isObject$2 = isObject;
	const jit = !globalConfig.jitless;
	const fastEnabled = jit && allowsEval.value;
	const catchall = def.catchall;
	let value;
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$2(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
			if (!fastpass) fastpass = generateFastpass(def.shape);
			payload = fastpass(payload, ctx);
			if (!catchall) return payload;
			return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
		}
		return superParse(payload, ctx);
	};
});
function handleUnionResults(results, final, inst, ctx) {
	for (const result of results) if (result.issues.length === 0) {
		final.value = result.value;
		return final;
	}
	const nonaborted = results.filter((r) => !aborted(r));
	if (nonaborted.length === 1) {
		final.value = nonaborted[0].value;
		return nonaborted[0];
	}
	final.issues.push({
		code: "invalid_union",
		input: final.value,
		inst,
		errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
	});
	return final;
}
const $ZodUnion = /*@__PURE__*/ $constructor("$ZodUnion", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
	defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
	defineLazyInternal(inst, "values", (zod) => {
		if (zod.def.options.every((o) => o._zod.values)) return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		if (zod.def.options.every((o) => o._zod.pattern)) {
			const patterns = zod.def.options.map((o) => o._zod.pattern);
			return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
		}
	});
	const first = def.options.length === 1 ? def.options[0]._zod.run : null;
	inst._zod.parse = (payload, ctx) => {
		if (first) return first(payload, ctx);
		let async = false;
		const results = [];
		for (const option of def.options) {
			const result = option._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) {
				results.push(result);
				async = true;
			} else {
				if (result.issues.length === 0) return result;
				results.push(result);
			}
		}
		if (!async) return handleUnionResults(results, payload, inst, ctx);
		return Promise.all(results).then((results) => {
			return handleUnionResults(results, payload, inst, ctx);
		});
	};
});
function discriminatorMap(def) {
	const map = /* @__PURE__ */ new Map();
	for (const option of def.options) {
		const values = option._zod.propValues?.[def.discriminator];
		if (!values || values.size === 0) throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
		for (const value of values) if (map.has(value)) {
			if (value !== void 0) throw new Error(`Duplicate discriminator value "${String(value)}"`);
			map.set(value, null);
		} else map.set(value, option);
	}
	return map;
}
const $ZodDiscriminatedUnion = /*@__PURE__*/ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
	def.inclusive = false;
	$ZodUnion.init(inst, def);
	const _super = inst._zod.parse;
	defineLazyInternal(inst, "propValues", (zod) => {
		const propValues = {};
		let undefinedCount = 0;
		for (const option of zod.def.options) {
			const pv = option._zod.propValues;
			if (!pv || Object.keys(pv).length === 0) throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
			if (pv[zod.def.discriminator]?.has(void 0)) undefinedCount++;
			for (const [k, v] of Object.entries(pv)) {
				if (!Object.prototype.hasOwnProperty.call(propValues, k)) assignProp(propValues, k, /* @__PURE__ */ new Set());
				for (const val of v) propValues[k].add(val);
			}
		}
		if (!zod.def.unionFallback && undefinedCount > 1) propValues[zod.def.discriminator]?.delete(void 0);
		return propValues;
	});
	def.options.forEach((option, i) => {
		const propShape = rawShape(option._zod.def);
		if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) throw new Error(`Invalid discriminated union option at index "${i}"`);
	});
	const disc = cached(() => discriminatorMap(def));
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isObject(input)) {
			payload.issues.push({
				code: "invalid_type",
				expected: "object",
				input,
				inst
			});
			return payload;
		}
		const value = input?.[def.discriminator];
		const opt = disc.value.get(value);
		if (opt && (value !== void 0 || ctx.direction !== "backward")) return opt._zod.run(payload, ctx);
		if (def.unionFallback || ctx.direction === "backward") return _super(payload, ctx);
		payload.issues.push({
			code: "invalid_union",
			errors: [],
			note: "No matching discriminator",
			discriminator: def.discriminator,
			options: Array.from(disc.value.keys()).filter((value) => disc.value.get(value) !== null),
			input,
			path: [def.discriminator],
			inst
		});
		return payload;
	};
});
const $ZodIntersection = /*@__PURE__*/ $constructor("$ZodIntersection", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		const left = def.left._zod.run({
			value: input,
			issues: []
		}, ctx);
		const right = def.right._zod.run({
			value: input,
			issues: []
		}, ctx);
		if (left instanceof Promise || right instanceof Promise) return Promise.all([left, right]).then(([left, right]) => {
			return handleIntersectionResults(payload, left, right);
		});
		return handleIntersectionResults(payload, left, right);
	};
});
function mergeValues(a, b) {
	if (a === b) return {
		valid: true,
		data: a
	};
	if (a instanceof Date && b instanceof Date && +a === +b) return {
		valid: true,
		data: a
	};
	if (isPlainObject(a) && isPlainObject(b)) {
		const bKeys = Object.keys(b);
		const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
		const newObj = {
			...a,
			...b
		};
		if (Object.prototype.hasOwnProperty.call(newObj, "__proto__")) delete newObj.__proto__;
		for (const key of sharedKeys) {
			if (key === "__proto__") continue;
			const sharedValue = mergeValues(a[key], b[key]);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
			};
			newObj[key] = sharedValue.data;
		}
		return {
			valid: true,
			data: newObj
		};
	}
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return {
			valid: false,
			mergeErrorPath: []
		};
		const newArray = [];
		for (let index = 0; index < a.length; index++) {
			const sharedValue = mergeValues(a[index], b[index]);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
			};
			newArray.push(sharedValue.data);
		}
		return {
			valid: true,
			data: newArray
		};
	}
	return {
		valid: false,
		mergeErrorPath: []
	};
}
function handleIntersectionResults(result, left, right) {
	const unrecKeys = /* @__PURE__ */ new Map();
	let unrecIssue;
	const keyIssues = /* @__PURE__ */ new Map();
	const collect = (iss, side) => {
		let keys;
		if (iss.code === "unrecognized_keys" && !iss.path?.length) {
			unrecIssue ?? (unrecIssue = iss);
			keys = iss.keys;
		} else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
			const k = String(iss.path[0]);
			if (!keyIssues.has(k)) keyIssues.set(k, iss);
			keys = [k];
		} else return false;
		for (const k of keys) {
			if (!unrecKeys.has(k)) unrecKeys.set(k, {});
			unrecKeys.get(k)[side] = true;
		}
		return true;
	};
	for (const iss of left.issues) if (!collect(iss, "l")) result.issues.push(iss);
	for (const iss of right.issues) if (!collect(iss, "r")) result.issues.push(iss);
	const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
	if (bothKeys.length) {
		const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
		if (aggregated.length) result.issues.push({
			...unrecIssue,
			keys: aggregated
		});
		for (const k of bothKeys) if (!aggregated.includes(k) && keyIssues.has(k)) result.issues.push(keyIssues.get(k));
	}
	const merged = mergeValues(left.value, right.value);
	if (!merged.valid) {
		if (aborted(result)) return result;
		throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
	}
	result.value = merged.data;
	return result;
}
const $ZodTuple = /*@__PURE__*/ $constructor("$ZodTuple", (inst, def) => {
	$ZodType.init(inst, def);
	const items = def.items;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				input,
				inst,
				expected: "tuple",
				code: "invalid_type"
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, [], ctx) : [];
		const proms = [];
		const optinStart = getTupleOptStart(items, "optin");
		const optoutStart = getTupleOptStart(items, "optout");
		if (!def.rest) {
			if (input.length < optinStart) {
				payload.issues.push({
					code: "too_small",
					minimum: optinStart,
					inclusive: true,
					input,
					inst,
					origin: "array"
				});
				return payload;
			}
			if (input.length > items.length) payload.issues.push({
				code: "too_big",
				maximum: items.length,
				inclusive: true,
				input,
				inst,
				origin: "array"
			});
		}
		const itemResults = new Array(items.length);
		const abortEarly = def.rest ? ctx?.abortEarly : void 0;
		let itemAborted = false;
		for (let i = 0; i < items.length; i++) {
			const r = items[i]._zod.run({
				value: input[i],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((rr) => {
				itemResults[i] = rr;
			}));
			else {
				itemResults[i] = r;
				if (abortEarly && !itemAborted && r.issues.length) itemAborted = aborted(r);
			}
		}
		if (def.rest && !itemAborted) {
			let i = items.length - 1;
			const rest = input.slice(items.length);
			let seen = payload.issues.length;
			for (const el of rest) {
				if (abortEarly && payload.issues.length !== seen) {
					if (aborted(payload, seen)) break;
					seen = payload.issues.length;
				}
				i++;
				const result = def.rest._zod.run({
					value: el,
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((r) => handleTupleResult(r, payload, i)));
				else handleTupleResult(result, payload, i);
			}
		}
		if (proms.length) return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
		return handleTupleResults(itemResults, payload, items, input, optoutStart);
	};
});
function getTupleOptStart(items, key) {
	for (let i = items.length - 1; i >= 0; i--) if (!(key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional")) return i + 1;
	return 0;
}
function handleTupleResult(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
	final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
	for (let i = 0; i < items.length; i++) {
		const r = itemResults[i];
		const isPresent = i < input.length;
		if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
			final.value.length = i;
			break;
		}
		if (r.issues.length) {
			if (!isPresent && i >= optoutStart) {
				final.value.length = i;
				break;
			}
			final.issues.push(...prefixIssues(i, r.issues));
		}
		final.value[i] = r.value;
	}
	for (let i = final.value.length - 1; i >= input.length; i--) if (items[i]._zod.optout === "optional" && final.value[i] === void 0) final.value.length = i;
	else break;
	return final;
}
const $ZodRecord = /*@__PURE__*/ $constructor("$ZodRecord", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isPlainObject(input)) {
			payload.issues.push({
				expected: "record",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		const proms = [];
		const values = def.keyType._zod.values;
		if (values && !def.partial) {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			const recordKeys = /* @__PURE__ */ new Set();
			for (const key of values) if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
				recordKeys.add(typeof key === "number" ? key.toString() : key);
				if (key === "__proto__") continue;
				const keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (keyResult.issues.length) {
					payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			let unrecognized;
			for (const key in input) if (!recordKeys.has(key)) {
				if (def.mode === "loose") {
					if (key === "__proto__") continue;
					payload.value[key] = input[key];
				} else {
					unrecognized = unrecognized ?? [];
					unrecognized.push(key);
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		} else {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			let unrecognized;
			for (const key of Reflect.ownKeys(input)) {
				if (key === "__proto__") continue;
				if (!Object.prototype.propertyIsEnumerable.call(input, key)) continue;
				let keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (typeof key === "string" && number$2.test(key) && keyResult.issues.length) {
					const retryResult = def.keyType._zod.run({
						value: Number(key),
						issues: []
					}, ctx);
					if (retryResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
					if (retryResult.issues.length === 0) keyResult = retryResult;
				}
				if (keyResult.issues.length) {
					if (def.mode === "loose") payload.value[key] = input[key];
					else if (values) {
						unrecognized = unrecognized ?? [];
						unrecognized.push(key);
					} else payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
});
const $ZodEnum = /*@__PURE__*/ $constructor("$ZodEnum", (inst, def) => {
	$ZodType.init(inst, def);
	const values = getEnumValues(def.entries);
	const valuesSet = new Set(values);
	inst._zod.values = valuesSet;
	defineLazyInternal(inst, "pattern", (zod) => {
		const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
		return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (valuesSet.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values,
			input,
			inst
		});
		return payload;
	};
});
const $ZodLiteral = /*@__PURE__*/ $constructor("$ZodLiteral", (inst, def) => {
	$ZodType.init(inst, def);
	const values = new Set(def.values);
	inst._zod.values = values;
	defineLazyInternal(inst, "pattern", (zod) => {
		const vals = zod.def.values;
		return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (values.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values: def.values,
			input,
			inst
		});
		return payload;
	};
});
const $ZodTransform = /*@__PURE__*/ $constructor("$ZodTransform", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "optional";
	globalConfig.memoizer?.guard(inst);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		const _out = def.transform(payload.value, payload);
		if (ctx.async) return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output) => {
			payload.value = output;
			return payload;
		});
		if (_out instanceof Promise) throw new $ZodAsyncError();
		payload.value = _out;
		return payload;
	};
});
function handleOptionalResult(payload, result) {
	payload.value = result.issues.length ? void 0 : result.value;
	return payload;
}
const $ZodOptional = /*@__PURE__*/ $constructor("$ZodOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	inst._zod.optout = "optional";
	defineLazyInternal(inst, "values", (zod) => {
		const values = zod.def.innerType._zod.values;
		return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === void 0) {
			if (def.innerType._zod.optin !== "defaulted") return payload;
			const result = def.innerType._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) return result.then((result) => handleOptionalResult(payload, result));
			return handleOptionalResult(payload, result);
		}
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodExactOptional = /*@__PURE__*/ $constructor("$ZodExactOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
	inst._zod.parse = (payload, ctx) => {
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodNullable = /*@__PURE__*/ $constructor("$ZodNullable", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
	});
	defineLazyInternal(inst, "values", (zod) => {
		return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === null) return payload;
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodDefault = /*@__PURE__*/ $constructor("$ZodDefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) {
			payload.value = def.defaultValue;
			/**
			* $ZodDefault returns the default value immediately in forward direction.
			* It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
			return payload;
		}
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleDefaultResult(result, def));
		return handleDefaultResult(result, def);
	};
});
function handleDefaultResult(payload, def) {
	if (payload.value === void 0) payload.value = def.defaultValue;
	return payload;
}
const $ZodPrefault = /*@__PURE__*/ $constructor("$ZodPrefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) payload.value = def.defaultValue;
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodNonOptional = /*@__PURE__*/ $constructor("$ZodNonOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => {
		const v = zod.def.innerType._zod.values;
		return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleNonOptionalResult(result, inst));
		return handleNonOptionalResult(result, inst);
	};
});
function handleNonOptionalResult(payload, inst) {
	if (!payload.issues.length && payload.value === void 0) payload.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: payload.value,
		inst
	});
	return payload;
}
function handleCatchResult(payload, result, def, ctx) {
	if (!result.issues.length) {
		payload.value = result.value;
		if (result.memo) payload.memo = true;
		return payload;
	}
	payload.value = def.catchValue({
		...result,
		value: payload.value,
		error: { issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())) },
		input: payload.value
	});
	return payload;
}
const $ZodCatch = /*@__PURE__*/ $constructor("$ZodCatch", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run({
			value: payload.value,
			issues: []
		}, ctx);
		if (result instanceof Promise) return result.then((result) => handleCatchResult(payload, result, def, ctx));
		return handleCatchResult(payload, result, def, ctx);
	};
});
const $ZodPipe = /*@__PURE__*/ $constructor("$ZodPipe", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") {
			const right = def.out._zod.run(payload, ctx);
			if (right instanceof Promise) return right.then((right) => handlePipeResult(right, def.in, ctx));
			return handlePipeResult(right, def.in, ctx);
		}
		const left = def.in._zod.run(payload, ctx);
		if (left instanceof Promise) return left.then((left) => handlePipeResult(left, def.out, ctx));
		return handlePipeResult(left, def.out, ctx);
	};
});
function handlePipeResult(left, next, ctx) {
	if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
		left.aborted = true;
		return left;
	}
	return next._zod.run({
		value: left.value,
		issues: left.issues
	}, ctx);
}
const $ZodReadonly = /*@__PURE__*/ $constructor("$ZodReadonly", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then(handleReadonlyResult);
		return handleReadonlyResult(result);
	};
});
function handleReadonlyResult(payload) {
	if (!payload.memo) payload.value = Object.freeze(payload.value);
	return payload;
}
const $ZodCustom = /*@__PURE__*/ $constructor("$ZodCustom", (inst, def) => {
	$ZodCheck.init(inst, def);
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _) => {
		return payload;
	};
	inst._zod.check = (payload) => {
		const input = payload.value;
		const r = def.fn(input);
		if (r instanceof Promise) return r.then((r) => handleRefineResult(r, payload, input, inst));
		handleRefineResult(r, payload, input, inst);
	};
});
function handleRefineResult(result, payload, input, inst) {
	if (!result) {
		const _iss = {
			code: "custom",
			input,
			inst,
			path: [...inst._zod.def.path ?? []],
			continue: !inst._zod.def.abort
		};
		if (inst._zod.def.params) _iss.params = inst._zod.def.params;
		payload.issues.push(issue(_iss));
	}
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
	constructor() {
		super(`Cannot parse a reference cycle that closes through a transform`);
		this.name = "ZodCyclicError";
	}
};
/** Keyed off the context object every schema in one parse call already shares. */
const STATE = "~memo";
const NO_ISSUES = [];
function isRef(value) {
	return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
	return issues.map((iss) => iss.path ? {
		...iss,
		path: iss.path.slice()
	} : { ...iss });
}
const recursive = /*@__PURE__*/ new WeakMap();
/** What the walk established, in order of certainty: ordered so the strongest answer among children wins. */
const NONE = 0;
const ASSUMED = 1;
const PROVEN = 2;
/** Whether this schema's subtree contains a cycle, so one parse can re-enter it. */
function isRecursive(inst, stack, resolve) {
	const cached = recursive.get(inst);
	if (cached !== void 0) return cached ? PROVEN : NONE;
	if (stack.has(inst)) return PROVEN;
	stack.add(inst);
	let result = NONE;
	const check = (child) => {
		if (result !== PROVEN && child?._zod) {
			const answer = isRecursive(child, stack, resolve);
			if (answer > result) result = answer;
		}
	};
	const shape = (sh, spread) => {
		let answer = NONE;
		for (const key of Reflect.ownKeys(sh)) {
			const desc = Object.getOwnPropertyDescriptor(sh, key);
			if (spread && !desc.enumerable) continue;
			const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
			if (child > answer) answer = child;
		}
		return answer;
	};
	const merge = (answer) => {
		if (answer > result) result = answer;
	};
	const def = inst._zod.def;
	switch (def.type) {
		case "object": {
			const raw = rawShape(def);
			merge(raw ? shape(raw, true) : ASSUMED);
			check(def.catchall);
			break;
		}
		case "array":
			check(def.element);
			break;
		case "tuple":
			for (const el of def.items) check(el);
			check(def.rest);
			break;
		case "record":
		case "map":
			check(def.keyType);
			check(def.valueType);
			break;
		case "set":
			check(def.valueType);
			break;
		case "union":
			for (const el of def.options) check(el);
			break;
		case "intersection":
			check(def.left);
			check(def.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			check(def.innerType);
			break;
		case "pipe":
			check(def.in);
			check(def.out);
			break;
		case "function":
			check(def.input);
			check(def.output);
			break;
		case "lazy": {
			const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);
			merge(inner ? isRecursive(inner, stack, false) : ASSUMED);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (const key in def) {
			const desc = Object.getOwnPropertyDescriptor(def, key);
			if (!desc || desc.get) continue;
			const value = desc.value;
			if (!value || typeof value !== "object") continue;
			if (value._zod) check(value);
			else if (Array.isArray(value)) for (const el of value) check(el);
		}
	}
	stack.delete(inst);
	return settle(inst, result);
}
/** An assumed answer must not outlive the resolution that settles it, so only a certain one is cached. */
function settle(inst, answer) {
	if (answer !== ASSUMED) recursive.set(inst, answer === PROVEN);
	return answer;
}
function bucketFor(state, inst) {
	let bucket = state.buckets.get(inst);
	if (!bucket) {
		bucket = /* @__PURE__ */ new WeakMap();
		state.buckets.set(inst, bucket);
	}
	return bucket;
}
let handoff;
const open = [];
const memo = {
	alloc(_inst, payload, empty) {
		const bucket = handoff;
		if (!bucket) return empty;
		handoff = void 0;
		const entry = {
			value: empty,
			issues: null
		};
		bucket.set(payload.value, entry);
		open.push(entry);
		return empty;
	},
	guard(inst) {
		var _a;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value)) throw new $ZodCyclicError();
				return base(payload, ctx);
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	},
	attach(inst) {
		var _a;
		let isRecursiveInst;
		let rechecked = false;
		let lastCtx;
		let lastBucket;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (isRecursiveInst === void 0) {
					const walked = isRecursive(inst, /* @__PURE__ */ new Set(), false);
					if (walked === NONE) {
						inst._zod.parse = base;
						if (inst._zod.run === wrapped) inst._zod.run = base;
						return base(payload, ctx);
					}
					if (walked === PROVEN || rechecked) isRecursiveInst = true;
					else rechecked = true;
				}
				const input = payload.value;
				if (!isRef(input)) return base(payload, ctx);
				let state = ctx[STATE];
				if (!state) {
					state = {
						buckets: /* @__PURE__ */ new WeakMap(),
						backEdges: void 0
					};
					ctx[STATE] = state;
				}
				let bucket;
				if (lastCtx === ctx) bucket = lastBucket;
				else {
					bucket = bucketFor(state, inst);
					lastCtx = ctx;
					lastBucket = bucket;
				}
				const hit = bucket.get(input);
				if (hit) {
					payload.value = hit.value;
					if (hit.issues) {
						if (hit.issues.length) payload.issues.push(...cloneIssues(hit.issues));
					} else {
						payload.memo = true;
						state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
						state.backEdges.add(hit.value);
					}
					return payload;
				}
				handoff = bucket;
				const depth = open.length;
				const result = base(payload, ctx);
				handoff = void 0;
				const entry = open.length > depth ? open.pop() : void 0;
				if (result instanceof Promise) return result.then((r) => {
					if (entry) entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
					return r;
				});
				if (entry) entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
				return result;
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	}
};
/** The memoizer that gives containers cycle support. `zod` installs it by default; `zod/mini` opts in with `config({ memoizer: memoizer() })`. */
function memoizer() {
	return memo;
}
/** Whether this value is a node a back-edge resolved to before it finished. */
function isBackEdge(ctx, value) {
	const backEdges = ctx[STATE]?.backEdges;
	return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/locales/en.js
const error = () => {
	const Sizable = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function getSizing(origin) {
		return Sizable[origin] ?? null;
	}
	const FormatDictionary = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	};
	const TypeDictionary = { nan: "NaN" };
	function getTypeName(type, input) {
		if (type === "number" && typeof input === "number" && !Number.isFinite(input)) return String(input);
		return TypeDictionary[type] ?? type;
	}
	return (issue) => {
		switch (issue.code) {
			case "invalid_type": return `Invalid input: expected ${getTypeName(issue.expected)}, received ${getTypeName(parsedType(issue.input), issue.input)}`;
			case "invalid_value":
				if (issue.values.length === 1) return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
				return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
			case "too_big": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
				return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
			}
			case "too_small": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
				return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
			}
			case "invalid_format": {
				const _issue = issue;
				if (_issue.format === "starts_with") return `Invalid string: must start with "${_issue.prefix}"`;
				if (_issue.format === "ends_with") return `Invalid string: must end with "${_issue.suffix}"`;
				if (_issue.format === "includes") return `Invalid string: must include "${_issue.includes}"`;
				if (_issue.format === "regex") return `Invalid string: must match pattern ${_issue.pattern}`;
				return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${issue.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${issue.origin}`;
			case "invalid_union":
				if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) return `Invalid discriminator value. Expected ${issue.options.map((o) => `'${o}'`).join(" | ")}`;
				if (issue.inclusive === false) return "Invalid input: more than one option matched";
				return "Invalid input";
			case "invalid_element": return `Invalid value in ${issue.origin}`;
			default: return `Invalid input`;
		}
	};
};
function en_default() {
	return { localeError: error() };
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/registries.js
var _a;
var $ZodRegistry = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
	}
	add(schema, ..._meta) {
		const meta = _meta[0];
		this._map.set(schema, meta);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.set(meta.id, schema);
		return this;
	}
	clear() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
		return this;
	}
	remove(schema) {
		const meta = this._map.get(schema);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.delete(meta.id);
		this._map.delete(schema);
		return this;
	}
	get(schema) {
		const p = schema._zod.parent;
		if (p) {
			const pm = { ...this.get(p) ?? {} };
			delete pm.id;
			const f = {
				...pm,
				...this._map.get(schema)
			};
			return Object.keys(f).length ? f : void 0;
		}
		return this._map.get(schema);
	}
	has(schema) {
		return this._map.has(schema);
	}
};
function registry() {
	return new $ZodRegistry();
}
(_a = globalThis).__zod_globalRegistry ?? (_a.__zod_globalRegistry = registry());
const globalRegistry = globalThis.__zod_globalRegistry;
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
	if (def.checks) def.checks = [...def.checks];
	return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
	return new Class(snapshotChecks({
		type: "string",
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _email(Class, params) {
	return new Class({
		type: "string",
		format: "email",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _guid(Class, params) {
	return new Class({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v4",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v6",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v7",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
	return new Class({
		type: "string",
		format: "url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _emoji(Class, params) {
	return new Class({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class, params) {
	return new Class({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link _cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
// @__NO_SIDE_EFFECTS__
function _cuid(Class, params) {
	return new Class({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class, params) {
	return new Class({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class, params) {
	return new Class({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _xid(Class, params) {
	return new Class({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class, params) {
	return new Class({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class, params) {
	return new Class({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class, params) {
	return new Class({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64(Class, params) {
	return new Class({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class, params) {
	return new Class({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _e164(Class, params) {
	return new Class({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class, params) {
	return new Class({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class, params) {
	return new Class({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: false,
		local: false,
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class, params) {
	return new Class({
		type: "string",
		format: "date",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class, params) {
	return new Class({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class, params) {
	return new Class({
		type: "string",
		format: "duration",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
	return new Class(snapshotChecks({
		type: "number",
		checks: [],
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _coercedNumber(Class, params) {
	return new Class(snapshotChecks({
		type: "number",
		coerce: true,
		checks: [],
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
	return new Class({
		type: "number",
		check: "number_format",
		abort: false,
		format: "safeint",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class, params) {
	return new Class({
		type: "boolean",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _undefined$1(Class, params) {
	return new Class({
		type: "undefined",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
	return new Class({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
	return new Class({
		type: "never",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
	return new $ZodCheckMultipleOf({
		check: "multiple_of",
		...normalizeParams(params),
		value
	});
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
	return new $ZodCheckMaxLength({
		check: "max_length",
		...normalizeParams(params),
		maximum
	});
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
	return new $ZodCheckMinLength({
		check: "min_length",
		...normalizeParams(params),
		minimum
	});
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
	return new $ZodCheckLengthEquals({
		check: "length_equals",
		...normalizeParams(params),
		length
	});
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
	return new $ZodCheckRegex({
		check: "string_format",
		format: "regex",
		...normalizeParams(params),
		pattern
	});
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
	return new $ZodCheckLowerCase({
		check: "string_format",
		format: "lowercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
	return new $ZodCheckUpperCase({
		check: "string_format",
		format: "uppercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
	return new $ZodCheckIncludes({
		check: "string_format",
		format: "includes",
		...normalizeParams(params),
		includes
	});
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
	return new $ZodCheckStartsWith({
		check: "string_format",
		format: "starts_with",
		...normalizeParams(params),
		prefix
	});
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
	return new $ZodCheckEndsWith({
		check: "string_format",
		format: "ends_with",
		...normalizeParams(params),
		suffix
	});
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
	return new $ZodCheckOverwrite({
		check: "overwrite",
		tx
	});
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
	return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
	return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
	return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
	return new Class({
		type: "array",
		element,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
	return new Class({
		type: "custom",
		check: "custom",
		fn,
		...normalizeParams(_params)
	});
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
	const ch = /* @__PURE__ */ _check((payload) => {
		payload.addIssue = (issue$2) => {
			if (typeof issue$2 === "string") payload.issues.push(issue(issue$2, payload.value, ch._zod.def));
			else {
				const _issue = issue$2;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = ch);
				_issue.continue ?? (_issue.continue = !ch._zod.def.abort);
				payload.issues.push(issue(_issue));
			}
		};
		return fn(payload.value, payload);
	}, params);
	return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
	const ch = new $ZodCheck({
		check: "custom",
		...normalizeParams(params)
	});
	ch._zod.check = fn;
	return ch;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
	for (const source of sources) for (const key of Reflect.ownKeys(source)) if (Object.prototype.propertyIsEnumerable.call(source, key)) assignProp(target, key, source[key]);
	return target;
}
function initializeContext(params) {
	let target = params?.target ?? "draft-2020-12";
	if (target === "draft-4") target = "draft-04";
	if (target === "draft-7") target = "draft-07";
	return {
		processors: params.processors ?? {},
		metadataRegistry: params?.metadata ?? globalRegistry,
		target,
		unrepresentable: params?.unrepresentable ?? "throw",
		override: params?.override ?? (() => {}),
		io: params?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: params?.cycles ?? "ref",
		reused: params?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: params?.external ?? void 0
	};
}
/**
* Applies the `unrepresentable` setting at a site that has no JSON Schema equivalent. Throws
* `message` unless the setting (or the handler's return value) says otherwise. Returns `true` if a
* custom JSON Schema was written into `json`, in which case the caller must not write its own.
*/
function handleUnrepresentable(schema, ctx, json, params, message) {
	const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({
		zodSchema: schema,
		path: params.path,
		message
	}) : ctx.unrepresentable;
	if (result === "any") return false;
	if (result === void 0 || result === "throw") throw new Error(message);
	Object.assign(json, result);
	return true;
}
function processSchema(schema, ctx, _params = {
	path: [],
	schemaPath: []
}) {
	var _a;
	const def = schema._zod.def;
	const seen = ctx.seen.get(schema);
	if (seen) {
		seen.count++;
		if (_params.schemaPath.includes(schema)) seen.cycle = _params.path;
		return seen.schema;
	}
	const result = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: _params.path
	};
	ctx.seen.set(schema, result);
	ctx.sharedDefsExtractedFor = void 0;
	ctx.sharedEmitDoneFor = void 0;
	const overrideSchema = schema._zod.toJSONSchema?.();
	if (overrideSchema) result.schema = overrideSchema;
	else {
		const params = {
			..._params,
			schemaPath: [..._params.schemaPath, schema],
			path: _params.path
		};
		if (schema._zod.processJSONSchema) schema._zod.processJSONSchema(ctx, result.schema, params);
		else {
			const _json = result.schema;
			const processor = ctx.processors[def.type];
			if (!processor) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
			processor(schema, ctx, _json, params);
		}
		const parent = schema._zod.parent;
		if (parent) {
			if (!result.ref) result.ref = parent;
			processSchema(parent, ctx, params);
			ctx.seen.get(parent).isParent = true;
		}
	}
	const meta = ctx.metadataRegistry.get(schema);
	if (meta) assignProps(result.schema, meta);
	if (ctx.io === "input" && isTransforming(schema)) {
		delete result.schema.examples;
		delete result.schema.default;
	}
	if (ctx.io === "input" && "_prefault" in result.schema) (_a = result.schema).default ?? (_a.default = result.schema._prefault);
	delete result.schema._prefault;
	return ctx.seen.get(schema).schema;
}
function encodeJSONPointerSegment(segment) {
	return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external) return;
	const idToSchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.entries()) {
		const id = ctx.metadataRegistry.get(entry[0])?.id;
		if (id) {
			const existing = idToSchema.get(id);
			if (existing && existing !== entry[0]) throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			idToSchema.set(id, entry[0]);
		}
	}
	const makeURI = (entry) => {
		const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
		if (ctx.external) {
			const externalId = ctx.external.registry.get(entry[0])?.id;
			const uriGenerator = ctx.external.uri ?? ((id) => id);
			if (externalId) return { ref: uriGenerator(externalId) };
			const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
			entry[1].defId = id;
			return {
				defId: id,
				ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}`
			};
		}
		const uriPrefix = `#`;
		const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
		if (entry[1] === root && !entry[1].schema.id) return { ref: uriPrefix };
		const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
		return {
			defId,
			ref: defUriPrefix + encodeJSONPointerSegment(defId)
		};
	};
	const extractToDef = (entry) => {
		if (entry[1].schema.$ref) return;
		const seen = entry[1];
		const { ref, defId } = makeURI(entry);
		seen.def = { ...seen.schema };
		if (defId) seen.defId = defId;
		const schema = seen.schema;
		for (const key in schema) delete schema[key];
		schema.$ref = ref;
	};
	if (ctx.cycles === "throw") for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.cycle) throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (schema === entry[0]) {
			extractToDef(entry);
			continue;
		}
		if (ctx.external) {
			const ext = ctx.external.registry.get(entry[0])?.id;
			if (schema !== entry[0] && ext) {
				extractToDef(entry);
				continue;
			}
		}
		if (ctx.metadataRegistry.get(entry[0])?.id) {
			extractToDef(entry);
			continue;
		}
		if (seen.cycle) {
			extractToDef(entry);
			continue;
		}
		if (seen.count > 1) {
			if (ctx.reused === "ref") extractToDef(entry);
		}
	}
	if (ctx.external) ctx.sharedDefsExtractedFor = ctx.external;
}
/** Rewrites `anyOf: [{type: "a"}, {type: "b"}]` to `type: ["a", "b"]`, which every JSON Schema draft treats as equivalent and most consumers render far better for the nullable case. Only branches that are a bare type assertion qualify — anything carrying a constraint, `$ref`, `const` or metadata is left alone. Runs after `flattenRef`, so a branch an override decorated or `$defs` extraction turned into a `$ref` is no longer bare and correctly stays in `anyOf`. `oneOf` is excluded: `integer` and `number` overlap, so "exactly one" and "at least one" are not the same there. OpenAPI 3.0 is excluded: its `type` must be a single string. */
function compactTypeUnion(schema) {
	const options = schema.anyOf;
	if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0) return;
	const types = [];
	for (const option of options) {
		if (!option || typeof option !== "object") return;
		compactTypeUnion(option);
		const keys = Object.keys(option);
		if (keys.length !== 1 || keys[0] !== "type") return;
		const type = option.type;
		for (const member of Array.isArray(type) ? type : [type]) {
			if (typeof member !== "string") return;
			if (!types.includes(member)) types.push(member);
		}
	}
	delete schema.anyOf;
	schema.type = types.length === 1 ? types[0] : types;
}
/** Keywords `foldIntersection` knows how to combine. Anything else — `$ref`, `patternProperties`,
* an annotation like `description` — makes a member unfoldable, so a constraint this does not
* understand leaves the `allOf` alone instead of being silently dropped or misattributed. */
const FOLDABLE_KEYS = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]);
const UNION_KEYS = ["oneOf", "anyOf"];
/** A member's constraint on a key it does not declare itself. A `catchall` states one; `false`, an absent `additionalProperties`, and the empty schema a loose object emits state nothing. */
function undeclaredConstraint(member) {
	const extra = member.additionalProperties;
	if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null) return null;
	return Object.keys(extra).length ? extra : null;
}
/** Combines object members into the single object they describe together, or returns `null` if any of them carries a keyword outside {@link FOLDABLE_KEYS}. */
function foldObjects(members) {
	const objects = [];
	for (const member of members) {
		if (typeof member !== "object" || member.type !== "object") return null;
		for (const key in member) if (!FOLDABLE_KEYS.has(key)) return null;
		objects.push(member);
	}
	const properties = {};
	const required = /* @__PURE__ */ new Set();
	for (const object of objects) {
		for (const key in object.properties) {
			if (Object.prototype.hasOwnProperty.call(properties, key)) continue;
			const parts = [];
			for (const other of objects) {
				const part = other.properties?.[key] ?? undeclaredConstraint(other);
				if (part === null || part === void 0) continue;
				if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part))) parts.push(part);
			}
			assignProp(properties, key, parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts });
		}
		for (const key of object.required ?? []) required.add(key);
	}
	const folded = {
		type: "object",
		properties
	};
	if (required.size) folded.required = [...required];
	if (objects.every((object) => object.additionalProperties === false)) folded.additionalProperties = false;
	else {
		const constraints = [];
		for (const object of objects) {
			const constraint = undeclaredConstraint(object);
			if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint))) constraints.push(constraint);
		}
		if (constraints.length === 1) folded.additionalProperties = constraints[0];
		else if (constraints.length > 1) folded.additionalProperties = { allOf: constraints };
	}
	return folded;
}
/** `additionalProperties` in an `allOf` member sees only that member's own `properties`, so two
* closed object members reject each other's keys and the schema validates nothing. Zod's parser
* pools the key sets instead — `handleIntersectionResults` reports a key as unrecognized only when
* *every* side rejects it — so the emitted schema has to pool them too, and folding the members
* into one object is the encoding that says so on every target.
*
* This runs from `finalize`, after `extractDefs`, which is what keeps it clear of the `$ref`
* machinery: a member extracted into `$defs` is already a `$ref` by now and declines to fold, so it
* keeps its reference and its own closedness rather than being inlined as a stale copy. */
function foldIntersection(json) {
	const allOf = json.allOf;
	if (!Array.isArray(allOf) || allOf.length < 2) return;
	for (const key of FOLDABLE_KEYS) if (key in json) return;
	const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
	let folded = null;
	if (!unions.length) folded = foldObjects(allOf);
	else {
		const union = unions[0];
		const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));
		if (Object.keys(union).length !== 1) return;
		const rest = allOf.filter((m) => m !== union);
		const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));
		if (branches.some((b) => !b)) return;
		folded = { [keyword]: branches };
	}
	if (!folded) return;
	delete json.allOf;
	assignProps(json, folded);
}
function finalize(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	const flattenRef = (zodSchema) => {
		const seen = ctx.seen.get(zodSchema);
		if (seen.ref === null) return;
		const schema = seen.def ?? seen.schema;
		const _cached = { ...schema };
		const ref = seen.ref;
		seen.ref = null;
		if (ref) {
			flattenRef(ref);
			const refSeen = ctx.seen.get(ref);
			const refSchema = refSeen.schema;
			if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
				schema.allOf = schema.allOf ?? [];
				schema.allOf.push(refSchema);
			} else assignProps(schema, refSchema);
			assignProps(schema, _cached);
			if (zodSchema._zod.parent === ref) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (!(key in _cached)) delete schema[key];
			}
			if (refSchema.$ref && refSeen.def) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) delete schema[key];
			}
		}
		const parent = zodSchema._zod.parent;
		if (parent && parent !== ref) {
			flattenRef(parent);
			const parentSeen = ctx.seen.get(parent);
			if (parentSeen?.schema.$ref) {
				schema.$ref = parentSeen.schema.$ref;
				if (parentSeen.def) for (const key in schema) {
					if (key === "$ref" || key === "allOf") continue;
					if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) delete schema[key];
				}
			}
		}
		ctx.override({
			zodSchema,
			jsonSchema: schema,
			path: seen.path ?? []
		});
	};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
		for (const entry of [...ctx.seen.entries()].reverse()) flattenRef(entry[0]);
		if (ctx.target !== "openapi-3.0") for (const entry of ctx.seen.entries()) compactTypeUnion(entry[1].def ?? entry[1].schema);
		for (const rewrite of ctx.deferred) rewrite();
		if (ctx.intersections.length) {
			const carriers = /* @__PURE__ */ new Map();
			for (const seen of ctx.seen.values()) for (const json of [seen.schema, seen.def]) {
				const allOf = json?.allOf;
				if (!Array.isArray(allOf)) continue;
				const existing = carriers.get(allOf);
				if (existing) existing.push(json);
				else carriers.set(allOf, [json]);
			}
			for (const allOf of ctx.intersections) for (const json of carriers.get(allOf) ?? []) foldIntersection(json);
		}
	}
	const result = {};
	if (ctx.target === "draft-2020-12") result.$schema = "https://json-schema.org/draft/2020-12/schema";
	else if (ctx.target === "draft-07") result.$schema = "http://json-schema.org/draft-07/schema#";
	else if (ctx.target === "draft-04") result.$schema = "http://json-schema.org/draft-04/schema#";
	else if (ctx.target === "openapi-3.0") {}
	if (ctx.external?.uri) {
		const id = ctx.external.registry.get(schema)?.id;
		if (!id) throw new Error("Schema is missing an `id` property");
		result.$id = ctx.external.uri(id);
	}
	assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
	const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
	if (rootMetaId !== void 0 && result.id === rootMetaId) delete result.id;
	const defs = ctx.external?.defs ?? {};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.def && seen.defId) {
			if (seen.def.id === seen.defId) delete seen.def.id;
			assignProp(defs, seen.defId, seen.def);
		}
	}
	if (ctx.external) ctx.sharedEmitDoneFor = ctx.external;
	if (ctx.external) {} else if (Object.keys(defs).length > 0) {
		if (ctx.target === "draft-2020-12") result.$defs = defs;
		else result.definitions = defs;
	}
	try {
		const finalized = JSON.parse(JSON.stringify(result));
		Object.defineProperty(finalized, "~standard", {
			value: {
				...schema["~standard"],
				jsonSchema: {
					input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
					output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
				}
			},
			enumerable: false,
			writable: false
		});
		return finalized;
	} catch (_err) {
		throw new Error("Error converting schema to JSON.");
	}
}
function isTransforming(_schema, _ctx) {
	const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
	if (ctx.seen.has(_schema)) return false;
	ctx.seen.add(_schema);
	const def = _schema._zod.def;
	if (def.type === "transform") return true;
	if (def.type === "array") return isTransforming(def.element, ctx);
	if (def.type === "set") return isTransforming(def.valueType, ctx);
	if (def.type === "lazy") return isTransforming(def.getter(), ctx);
	if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") return isTransforming(def.innerType, ctx);
	if (def.type === "intersection") return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
	if (def.type === "record" || def.type === "map") return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
	if (def.type === "pipe") {
		if (_schema._zod.traits.has("$ZodCodec")) return true;
		return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
	}
	if (def.type === "object") {
		for (const key in def.shape) if (isTransforming(def.shape[key], ctx)) return true;
		return false;
	}
	if (def.type === "union") {
		for (const option of def.options) if (isTransforming(option, ctx)) return true;
		return false;
	}
	if (def.type === "tuple") {
		for (const item of def.items) if (isTransforming(item, ctx)) return true;
		if (def.rest && isTransforming(def.rest, ctx)) return true;
		return false;
	}
	return false;
}
/**
* Creates a toJSONSchema method for a schema instance.
* This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
*/
const createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
	const ctx = initializeContext({
		...params,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
const createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
	const { libraryOptions, target } = params ?? {};
	const ctx = initializeContext({
		...libraryOptions ?? {},
		target,
		io,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/json-schema-processors.js
const narrowMin = (agg, key, value) => {
	if (agg[key] === void 0 || value > agg[key]) agg[key] = value;
};
const narrowMax = (agg, key, value) => {
	if (agg[key] === void 0 || value < agg[key]) agg[key] = value;
};
const narrowBoth = (agg, value) => {
	narrowMin(agg, "minimum", value);
	narrowMax(agg, "maximum", value);
};
const addDivisor = (agg, value) => {
	agg.multipleOf ?? (agg.multipleOf = []);
	if (!agg.multipleOf.includes(value)) agg.multipleOf.push(value);
};
const addPattern = (agg, pattern) => {
	agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
	agg.patterns.add(pattern);
};
const intersectMime = (agg, mime) => {
	agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
const setFormat = (agg, format) => {
	agg.format = format;
	if (format.includes("int")) agg.isInt = true;
};
const minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
const maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
const formatContributor = (ranges) => (agg, def) => {
	setFormat(agg, def.format);
	const [minimum, maximum] = ranges[def.format];
	narrowMin(agg, "minimum", minimum);
	narrowMax(agg, "maximum", maximum);
};
const contributors = {
	greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
	less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
	multiple_of: (agg, def) => addDivisor(agg, def.value),
	number_format: formatContributor(NUMBER_FORMAT_RANGES),
	bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
	min_length: minContributor,
	max_length: maxContributor,
	length_equals: (agg, def) => narrowBoth(agg, def.length),
	min_size: minContributor,
	max_size: maxContributor,
	size_equals: (agg, def) => narrowBoth(agg, def.size),
	string_format: (agg, def) => {
		setFormat(agg, def.format);
		if (def.pattern) addPattern(agg, def.pattern);
		if (def.format === "base64" || def.format === "base64url") agg.contentEncoding = def.format;
		if (def.local || def.precision === -1) agg.laxFormat = true;
	},
	mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
	const agg = {};
	const def = schema._zod.def;
	const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
	for (const ch of list) contributors[ch._zod.def.check]?.(agg, ch._zod.def);
	const bag = schema._zod.bag;
	if (bag.minimum !== void 0) narrowMin(agg, "minimum", bag.minimum);
	if (bag.exclusiveMinimum !== void 0) narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
	if (bag.maximum !== void 0) narrowMax(agg, "maximum", bag.maximum);
	if (bag.exclusiveMaximum !== void 0) narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
	if (bag.multipleOf !== void 0) addDivisor(agg, bag.multipleOf);
	if (bag.format !== void 0) {
		agg.format ?? (agg.format = bag.format);
		if (bag.format.includes("int")) agg.isInt = true;
	}
	if (bag.mime) intersectMime(agg, bag.mime);
	for (const pattern of bag.patterns ?? []) addPattern(agg, pattern);
	return agg;
}
const formatMap = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
};
const exactPatterns = /* @__PURE__ */ new Map([[base64Charset, base64], [base64urlCharset, base64url]]);
const exactPattern = (p) => exactPatterns.get(p) ?? p;
const stringProcessor = (schema, ctx, _json, _params) => {
	const json = _json;
	json.type = "string";
	const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minLength = minimum;
	if (typeof maximum === "number") json.maxLength = maximum;
	if (format) {
		json.format = formatMap[format] ?? format;
		if (json.format === "") delete json.format;
		if (format === "time" || laxFormat) delete json.format;
	}
	if (contentEncoding) json.contentEncoding = contentEncoding;
	if (patterns && patterns.size > 0) {
		const patternList = [...patterns].map(exactPattern);
		if (patternList.length === 1) json.pattern = patternList[0].source;
		else if (patternList.length > 1) json.allOf = [...patternList.map((regex) => ({
			...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: regex.source
		}))];
	}
};
const numberProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
	json.type = isInt ? "integer" : "number";
	const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
	const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
	const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
	if (exMin) {
		if (legacy) {
			json.minimum = exclusiveMinimum;
			json.exclusiveMinimum = true;
		} else json.exclusiveMinimum = exclusiveMinimum;
	} else if (typeof minimum === "number") json.minimum = minimum;
	if (exMax) {
		if (legacy) {
			json.maximum = exclusiveMaximum;
			json.exclusiveMaximum = true;
		} else json.exclusiveMaximum = exclusiveMaximum;
	} else if (typeof maximum === "number") json.maximum = maximum;
	if (multipleOf) {
		const divisors = /* @__PURE__ */ new Set();
		for (const divisor of multipleOf) if (Number.isFinite(divisor) && divisor !== 0) divisors.add(Math.abs(divisor));
		else handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
		const [first, ...rest] = divisors;
		if (first !== void 0) json.multipleOf = first;
		if (rest.length) json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
	}
};
const booleanProcessor = (_schema, _ctx, json, _params) => {
	json.type = "boolean";
};
const undefinedProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Undefined cannot be represented in JSON Schema");
};
const neverProcessor = (_schema, _ctx, json, _params) => {
	json.not = {};
};
const enumProcessor = (schema, _ctx, json, _params) => {
	const values = getEnumValues(schema._zod.def.entries);
	if (values.length === 0) {
		json.not = {};
		return;
	}
	if (values.every((v) => typeof v === "number")) json.type = "number";
	if (values.every((v) => typeof v === "string")) json.type = "string";
	json.enum = values;
};
const literalProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	if (def.values.length === 0) {
		json.not = {};
		return;
	}
	const vals = [];
	for (const val of def.values) if (val === void 0) {
		if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof val === "bigint") {
		if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema")) return;
		vals.push(Number(val));
	} else vals.push(val);
	if (vals.length === 0) {} else if (vals.length === 1) {
		const val = vals[0];
		json.type = val === null ? "null" : typeof val;
		if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") json.enum = [val];
		else json.const = val;
	} else {
		if (vals.every((v) => typeof v === "number")) json.type = "number";
		if (vals.every((v) => typeof v === "string")) json.type = "string";
		if (vals.every((v) => typeof v === "boolean")) json.type = "boolean";
		if (vals.every((v) => v === null)) json.type = "null";
		json.enum = vals;
	}
};
const customProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
const transformProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
const arrayProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
	json.type = "array";
	json.items = processSchema(def.element, ctx, {
		...params,
		path: [...params.path, "items"]
	});
};
function inputOptin(schema) {
	const def = schema._zod.def;
	if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) return inputOptin(def.out);
	if (def.type === "catch") return inputOptin(def.innerType);
	return schema._zod.optin;
}
const objectProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const shape = def.shape;
	if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) return;
	json.type = "object";
	json.properties = {};
	for (const key in shape) assignProp(json.properties, key, processSchema(shape[key], ctx, {
		...params,
		path: [
			...params.path,
			"properties",
			key
		]
	}));
	const requiredKeys = [];
	for (const key of Object.keys(shape)) {
		const field = def.shape[key];
		if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) requiredKeys.push(key);
	}
	if (requiredKeys.length > 0) json.required = requiredKeys;
	if (def.catchall?._zod.def.type === "never") json.additionalProperties = false;
	else if (!def.catchall) {
		if (ctx.io === "output") json.additionalProperties = false;
	} else if (def.catchall) json.additionalProperties = processSchema(def.catchall, ctx, {
		...params,
		path: [...params.path, "additionalProperties"]
	});
};
const unionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const isExclusive = def.inclusive === false;
	const options = def.options.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			isExclusive ? "oneOf" : "anyOf",
			i
		]
	}));
	if (isExclusive) json.oneOf = options;
	else json.anyOf = options;
};
const intersectionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const a = processSchema(def.left, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			0
		]
	});
	const b = processSchema(def.right, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			1
		]
	});
	const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
	const allOf = [...isSimpleIntersection(a) ? a.allOf : [a], ...isSimpleIntersection(b) ? b.allOf : [b]];
	json.allOf = allOf;
	ctx.intersections.push(allOf);
};
const tupleProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "array";
	const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
	const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
	const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			prefixPath,
			i
		]
	}));
	const rest = def.rest ? processSchema(def.rest, ctx, {
		...params,
		path: [
			...params.path,
			restPath,
			...ctx.target === "openapi-3.0" ? [def.items.length] : []
		]
	}) : null;
	let minItems = def.items.length;
	while (minItems > 0) {
		const item = def.items[minItems - 1];
		if (!(ctx.io === "input" ? inputOptin(item) !== void 0 : item._zod.optout === "optional")) break;
		minItems--;
	}
	const maxItems = def.items.length;
	const isClosed = !def.rest;
	if (ctx.target === "draft-2020-12") {
		json.prefixItems = prefixItems;
		if (isClosed) json.items = false;
		else if (rest) json.items = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else if (ctx.target === "openapi-3.0") {
		json.items = { anyOf: prefixItems };
		if (rest) json.items.anyOf.push(rest);
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else {
		json.items = prefixItems;
		if (isClosed) json.additionalItems = false;
		else if (rest) json.additionalItems = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	}
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
};
/** JSON object keys are always strings, so a numeric record key schema is re-expressed over the
* numeric-string form the record parser matches. Deferred to `finalize`, after the flatten: a key
* behind a wrapper only carries its own `type` before then, and a union key only has its branches.
*
* A numeric bound cannot apply to a property name, so `minimum` and its siblings are dropped rather
* than carried over: keeping them beside `type: "string"` reproduces the match-nothing schema this
* exists to fix. A key that carries one therefore emits wider than the record parses — `z.record(z.number().min(5), V)`
* accepts `"3"` — which is the deliberate trade, since throwing on it would reject an ordinary schema
* outright. */
function stringifyKeyNames(bySchema, json, visited) {
	if (json.$ref) {
		if (visited.has(json)) return json;
		visited.add(json);
		const def = bySchema.get(json)?.def;
		if (!def) return json;
		const inlined = stringifyKeyNames(bySchema, def, visited);
		return inlined === def ? json : inlined;
	}
	for (const keyword of ["anyOf", "oneOf"]) {
		const branches = json[keyword];
		if (!Array.isArray(branches)) continue;
		const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
		if (mapped.some((branch, i) => branch !== branches[i])) json = {
			...json,
			[keyword]: mapped
		};
	}
	const types = Array.isArray(json.type) ? json.type : [json.type];
	const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
	const values = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
	if (!numericType && !values?.some((v) => typeof v === "number")) return json;
	const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
	if (rest.enum) rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
	else if (typeof rest.const === "number") rest.const = String(rest.const);
	if (!numericType) return rest;
	rest.type = "string";
	if (!values) rest.pattern = (types.includes("number") ? number$2 : integer).source;
	return rest;
}
/** Every record of one conversion, so the carriers are found in a single pass rather than once per record. */
const pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
	const bySchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.values()) if (entry.def && !bySchema.has(entry.schema)) bySchema.set(entry.schema, entry);
	const rewrites = /* @__PURE__ */ new Map();
	for (const record of pendingRecords.get(ctx) ?? []) {
		const seen = ctx.seen.get(record);
		const names = (seen?.def ?? seen?.schema)?.propertyNames;
		if (!names || names === true || rewrites.has(names)) continue;
		const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
		if (rewritten !== names) rewrites.set(names, rewritten);
	}
	if (!rewrites.size) return;
	for (const entry of ctx.seen.values()) for (const carrier of [entry.schema, entry.def]) {
		const rewritten = carrier && rewrites.get(carrier.propertyNames);
		if (rewritten) carrier.propertyNames = rewritten;
	}
}
const recordProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "object";
	const keyType = def.keyType;
	const patterns = aggregateChecks(keyType).patterns;
	if (def.mode === "loose" && patterns && patterns.size > 0) {
		const valueSchema = processSchema(def.valueType, ctx, {
			...params,
			path: [
				...params.path,
				"patternProperties",
				"*"
			]
		});
		json.patternProperties = {};
		for (const pattern of patterns) assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
	} else {
		if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
			json.propertyNames = processSchema(def.keyType, ctx, {
				...params,
				path: [...params.path, "propertyNames"]
			});
			let pending = pendingRecords.get(ctx);
			if (!pending) {
				pending = [];
				pendingRecords.set(ctx, pending);
				ctx.deferred.push(() => rewriteKeyNames(ctx));
			}
			pending.push(schema);
		}
		json.additionalProperties = processSchema(def.valueType, ctx, {
			...params,
			path: [...params.path, "additionalProperties"]
		});
	}
	const keyValues = keyType._zod.values;
	const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
	if (keyValues && !def.partial && !omittableOnInput) {
		const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
		if (validKeyValues.length > 0) json.required = validKeyValues.map(String);
	}
};
const nullableProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const inner = processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	if (ctx.target === "openapi-3.0") {
		seen.ref = def.innerType;
		json.nullable = true;
	} else json.anyOf = [inner, { type: "null" }];
};
const nonoptionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
/** Round-trips a default value through JSON so the emitted schema is guaranteed to be valid JSON.
* A BigInt has no reliable encoding, so it goes through `unrepresentable` like any other
* unrepresentable value. Returns a sentinel when the caller must not write a default of its own. */
const UNREPRESENTABLE_DEFAULT = Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
	let unrepresentable = false;
	const serialized = JSON.stringify(value, (_, val) => {
		if (typeof val !== "bigint") return val;
		unrepresentable = true;
		return null;
	});
	if (!unrepresentable) return JSON.parse(serialized);
	handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
	return UNREPRESENTABLE_DEFAULT;
}
const defaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json.default = value;
};
const prefaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	if (ctx.io !== "input") return;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json._prefault = value;
};
const catchProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	let catchValue;
	try {
		catchValue = def.catchValue(void 0);
	} catch {
		handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	json.default = catchValue;
};
const pipeProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	const inIsTransform = def.in._zod.traits.has("$ZodTransform");
	const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
	processSchema(innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = innerType;
};
const readonlyProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	json.readOnly = true;
};
const optionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/errors.js
const _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
	Object.defineProperty(proto, key, {
		configurable: true,
		enumerable: false,
		get() {
			const value = make(this);
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
			return value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
		}
	});
}
const initializer = (inst, issues) => {
	$ZodError.init(inst, issues);
	inst.name = "ZodError";
	const proto = Object.getPrototypeOf(inst);
	if (_installedErrorProtos.has(proto)) return;
	_installedErrorProtos.add(proto);
	_lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
	_lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
	_lazyMethod(proto, "addIssue", (self) => (issue) => {
		self.issues.push(issue);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	_lazyMethod(proto, "addIssues", (self) => (issues) => {
		self.issues.push(...issues);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	Object.defineProperty(proto, "isEmpty", {
		configurable: true,
		enumerable: false,
		get() {
			return this.issues.length === 0;
		}
	});
};
const ZodRealError = /*@__PURE__*/ $constructor("ZodError", initializer, void 0, { Parent: Error });
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/parse.js
const parse = /* @__PURE__ */ _parse(ZodRealError);
const parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
const safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
const safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
const encode = /* @__PURE__ */ _encode(ZodRealError);
const decode = /* @__PURE__ */ _decode(ZodRealError);
const encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
const decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
const safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
const safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
const safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
const safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
	if (!globalConfig.localeError) config(en_default());
}
function _ensureDefaultMemoizer() {
	if (!globalConfig.memoizer) config({ memoizer: memoizer() });
}
const ZodType = /*@__PURE__*/ $constructor("ZodType", (inst, def) => {
	_ensureDefaultLocale();
	$ZodType.init(inst, def);
	inst.def = def;
	inst.type = def.type;
	return inst;
}, {
	check(...chks) {
		const def = this.def;
		return this.clone(mergeDefs(def, { checks: [...def.checks ?? [], ...chks.map((ch) => typeof ch === "function" ? { _zod: {
			check: ch,
			def: { check: "custom" },
			onattach: []
		} } : ch)] }), { parent: true });
	},
	with(...chks) {
		return this.check(...chks);
	},
	clone(def, params) {
		return clone(this, def, params);
	},
	brand() {
		return this;
	},
	register(reg, meta) {
		reg.add(this, meta);
		return this;
	},
	refine(check, params) {
		return this.check(refine(check, params));
	},
	superRefine(refinement, params) {
		return this.check(superRefine(refinement, params));
	},
	overwrite(fn) {
		return this.check(/* @__PURE__ */ _overwrite(fn));
	},
	optional() {
		return optional(this);
	},
	exactOptional() {
		return exactOptional(this);
	},
	nullable() {
		return nullable(this);
	},
	nullish() {
		return optional(nullable(this));
	},
	nonoptional(params) {
		return nonoptional(this, params);
	},
	array() {
		return array(this);
	},
	or(arg) {
		return union([this, arg]);
	},
	and(arg) {
		return intersection(this, arg);
	},
	transform(tx) {
		return pipe(this, transform(tx));
	},
	default(d) {
		return _default(this, d);
	},
	prefault(d) {
		return prefault(this, d);
	},
	catch(params) {
		return _catch(this, params);
	},
	pipe(target) {
		return pipe(this, target);
	},
	readonly() {
		return readonly(this);
	},
	describe(description) {
		const cl = this.clone();
		globalRegistry.add(cl, { description });
		return cl;
	},
	meta(...args) {
		if (args.length === 0) return globalRegistry.get(this);
		const cl = this.clone();
		globalRegistry.add(cl, args[0]);
		return cl;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(fn, ...args) {
		return args.length === 0 ? fn(this) : fn(this, ...args);
	},
	get "~standard"() {
		return hide(this, "~standard", {
			...standardProps(this),
			jsonSchema: {
				input: createStandardJSONSchemaMethod(this, "input"),
				output: createStandardJSONSchemaMethod(this, "output")
			}
		});
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	},
	parse: function _parse(data, params) {
		return parse(this, data, params, { callee: _parse });
	},
	parseAsync: async function _parseAsync(data, params) {
		return await parseAsync(this, data, params, { callee: _parseAsync });
	},
	safeParse(data, params) {
		return safeParse(this, data, params);
	},
	async safeParseAsync(data, params) {
		return safeParseAsync(this, data, params);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(value) {
		own(this, "spa", value);
	},
	validate(data, params) {
		return validate(this, data, params);
	},
	validateAsync(data, params) {
		return validateAsync$1(this, data, params);
	},
	encode: function _encode(data, params) {
		return encode(this, data, params, { callee: _encode });
	},
	decode: function _decode(data, params) {
		return decode(this, data, params, { callee: _decode });
	},
	encodeAsync: async function _encodeAsync(data, params) {
		return await encodeAsync(this, data, params, { callee: _encodeAsync });
	},
	decodeAsync: async function _decodeAsync(data, params) {
		return await decodeAsync(this, data, params, { callee: _decodeAsync });
	},
	safeEncode(data, params) {
		return safeEncode(this, data, params);
	},
	safeDecode(data, params) {
		return safeDecode(this, data, params);
	},
	async safeEncodeAsync(data, params) {
		return safeEncodeAsync(this, data, params);
	},
	async safeDecodeAsync(data, params) {
		return safeDecodeAsync(this, data, params);
	},
	toJSONSchema(params) {
		return createToJSONSchemaMethod(this, {})(params);
	},
	get description() {
		return globalRegistry.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
});
/** @internal */
const _ZodString = /*@__PURE__*/ $constructor("_ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
}, /*@__PURE__*/ derived({
	format: (inst) => aggregateChecks(inst).format ?? null,
	minLength: (inst) => aggregateChecks(inst).minimum ?? null,
	maxLength: (inst) => aggregateChecks(inst).maximum ?? null
}, {
	regex(...args) {
		return this.check(/* @__PURE__ */ _regex(...args));
	},
	includes(...args) {
		return this.check(/* @__PURE__ */ _includes(...args));
	},
	startsWith(...args) {
		return this.check(/* @__PURE__ */ _startsWith(...args));
	},
	endsWith(...args) {
		return this.check(/* @__PURE__ */ _endsWith(...args));
	},
	min(...args) {
		return this.check(/* @__PURE__ */ _minLength(...args));
	},
	max(...args) {
		return this.check(/* @__PURE__ */ _maxLength(...args));
	},
	length(...args) {
		return this.check(/* @__PURE__ */ _length(...args));
	},
	nonempty(...args) {
		return this.check(/* @__PURE__ */ _minLength(1, ...args));
	},
	lowercase(params) {
		return this.check(/* @__PURE__ */ _lowercase(params));
	},
	uppercase(params) {
		return this.check(/* @__PURE__ */ _uppercase(params));
	},
	trim() {
		return this.check(/* @__PURE__ */ _trim());
	},
	normalize(...args) {
		return this.check(/* @__PURE__ */ _normalize(...args));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ _toLowerCase());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ _toUpperCase());
	},
	slugify() {
		return this.check(/* @__PURE__ */ _slugify());
	}
}));
const ZodString = /*@__PURE__*/ $constructor("ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	_ZodString.init(inst, def);
}, {
	email(params) {
		return this.check(/* @__PURE__ */ _email(ZodEmail, params));
	},
	url(params) {
		return this.check(/* @__PURE__ */ _url(ZodURL, params));
	},
	jwt(params) {
		return this.check(/* @__PURE__ */ _jwt(ZodJWT, params));
	},
	emoji(params) {
		return this.check(/* @__PURE__ */ _emoji(ZodEmoji, params));
	},
	guid(params) {
		return this.check(/* @__PURE__ */ _guid(ZodGUID, params));
	},
	uuid(params) {
		return this.check(/* @__PURE__ */ _uuid(ZodUUID, params));
	},
	uuidv4(params) {
		return this.check(/* @__PURE__ */ _uuidv4(ZodUUID, params));
	},
	uuidv6(params) {
		return this.check(/* @__PURE__ */ _uuidv6(ZodUUID, params));
	},
	uuidv7(params) {
		return this.check(/* @__PURE__ */ _uuidv7(ZodUUID, params));
	},
	nanoid(params) {
		return this.check(/* @__PURE__ */ _nanoid(ZodNanoID, params));
	},
	cuid(params) {
		return this.check(/* @__PURE__ */ _cuid(ZodCUID, params));
	},
	cuid2(params) {
		return this.check(/* @__PURE__ */ _cuid2(ZodCUID2, params));
	},
	ulid(params) {
		return this.check(/* @__PURE__ */ _ulid(ZodULID, params));
	},
	base64(params) {
		return this.check(/* @__PURE__ */ _base64(ZodBase64, params));
	},
	base64url(params) {
		return this.check(/* @__PURE__ */ _base64url(ZodBase64URL, params));
	},
	xid(params) {
		return this.check(/* @__PURE__ */ _xid(ZodXID, params));
	},
	ksuid(params) {
		return this.check(/* @__PURE__ */ _ksuid(ZodKSUID, params));
	},
	ipv4(params) {
		return this.check(/* @__PURE__ */ _ipv4(ZodIPv4, params));
	},
	ipv6(params) {
		return this.check(/* @__PURE__ */ _ipv6(ZodIPv6, params));
	},
	cidrv4(params) {
		return this.check(/* @__PURE__ */ _cidrv4(ZodCIDRv4, params));
	},
	cidrv6(params) {
		return this.check(/* @__PURE__ */ _cidrv6(ZodCIDRv6, params));
	},
	e164(params) {
		return this.check(/* @__PURE__ */ _e164(ZodE164, params));
	},
	datetime(params) {
		return this.check(/* @__PURE__ */ _isoDateTime(ZodISODateTime, params));
	},
	date(params) {
		return this.check(/* @__PURE__ */ _isoDate(ZodISODate, params));
	},
	time(params) {
		return this.check(/* @__PURE__ */ _isoTime(ZodISOTime, params));
	},
	duration(params) {
		return this.check(/* @__PURE__ */ _isoDuration(ZodISODuration, params));
	}
});
function string(params) {
	return /* @__PURE__ */ _string(ZodString, params);
}
const ZodStringFormat = /*@__PURE__*/ $constructor("ZodStringFormat", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	_ZodString.init(inst, def);
});
const ZodISODateTime = /*@__PURE__*/ $constructor("ZodISODateTime", (inst, def) => {
	$ZodISODateTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodISODate = /*@__PURE__*/ $constructor("ZodISODate", (inst, def) => {
	$ZodISODate.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodISOTime = /*@__PURE__*/ $constructor("ZodISOTime", (inst, def) => {
	$ZodISOTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodISODuration = /*@__PURE__*/ $constructor("ZodISODuration", (inst, def) => {
	$ZodISODuration.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodEmail = /*@__PURE__*/ $constructor("ZodEmail", (inst, def) => {
	$ZodEmail.init(inst, def);
	ZodStringFormat.init(inst, def);
});
function email(params) {
	return /* @__PURE__ */ _email(ZodEmail, params);
}
const ZodGUID = /*@__PURE__*/ $constructor("ZodGUID", (inst, def) => {
	$ZodGUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodUUID = /*@__PURE__*/ $constructor("ZodUUID", (inst, def) => {
	$ZodUUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
function uuid(params) {
	return /* @__PURE__ */ _uuid(ZodUUID, params);
}
const ZodURL = /*@__PURE__*/ $constructor("ZodURL", (inst, def) => {
	$ZodURL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
function url(params) {
	return /* @__PURE__ */ _url(ZodURL, params);
}
const ZodEmoji = /*@__PURE__*/ $constructor("ZodEmoji", (inst, def) => {
	$ZodEmoji.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodNanoID = /*@__PURE__*/ $constructor("ZodNanoID", (inst, def) => {
	$ZodNanoID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
const ZodCUID = /*@__PURE__*/ $constructor("ZodCUID", (inst, def) => {
	$ZodCUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodCUID2 = /*@__PURE__*/ $constructor("ZodCUID2", (inst, def) => {
	$ZodCUID2.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodULID = /*@__PURE__*/ $constructor("ZodULID", (inst, def) => {
	$ZodULID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodXID = /*@__PURE__*/ $constructor("ZodXID", (inst, def) => {
	$ZodXID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodKSUID = /*@__PURE__*/ $constructor("ZodKSUID", (inst, def) => {
	$ZodKSUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodIPv4 = /*@__PURE__*/ $constructor("ZodIPv4", (inst, def) => {
	$ZodIPv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodIPv6 = /*@__PURE__*/ $constructor("ZodIPv6", (inst, def) => {
	$ZodIPv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodCIDRv4 = /*@__PURE__*/ $constructor("ZodCIDRv4", (inst, def) => {
	$ZodCIDRv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodCIDRv6 = /*@__PURE__*/ $constructor("ZodCIDRv6", (inst, def) => {
	$ZodCIDRv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodBase64 = /*@__PURE__*/ $constructor("ZodBase64", (inst, def) => {
	$ZodBase64.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodBase64URL = /*@__PURE__*/ $constructor("ZodBase64URL", (inst, def) => {
	$ZodBase64URL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodE164 = /*@__PURE__*/ $constructor("ZodE164", (inst, def) => {
	$ZodE164.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodJWT = /*@__PURE__*/ $constructor("ZodJWT", (inst, def) => {
	$ZodJWT.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodNumber = /*@__PURE__*/ $constructor("ZodNumber", (inst, def) => {
	$ZodNumber.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
	inst.isFinite = true;
}, /*@__PURE__*/ derived({
	minValue: (inst) => {
		const { minimum, exclusiveMinimum } = aggregateChecks(inst);
		return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
	},
	maxValue: (inst) => {
		const { maximum, exclusiveMaximum } = aggregateChecks(inst);
		return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
	},
	isInt: (inst) => {
		const { isInt, multipleOf } = aggregateChecks(inst);
		return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
	},
	format: (inst) => aggregateChecks(inst).format ?? null
}, {
	gt(value, params) {
		return this.check(/* @__PURE__ */ _gt(value, params));
	},
	gte(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	min(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	lt(value, params) {
		return this.check(/* @__PURE__ */ _lt(value, params));
	},
	lte(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	max(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	int(params) {
		return this.check(int(params));
	},
	safe(params) {
		return this.check(int(params));
	},
	positive(params) {
		return this.check(/* @__PURE__ */ _gt(0, params));
	},
	nonnegative(params) {
		return this.check(/* @__PURE__ */ _gte(0, params));
	},
	negative(params) {
		return this.check(/* @__PURE__ */ _lt(0, params));
	},
	nonpositive(params) {
		return this.check(/* @__PURE__ */ _lte(0, params));
	},
	multipleOf(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	step(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	finite() {
		return this;
	}
}));
function number$1(params) {
	return /* @__PURE__ */ _number(ZodNumber, params);
}
const ZodNumberFormat = /*@__PURE__*/ $constructor("ZodNumberFormat", (inst, def) => {
	$ZodNumberFormat.init(inst, def);
	ZodNumber.init(inst, def);
});
function int(params) {
	return /* @__PURE__ */ _int(ZodNumberFormat, params);
}
const ZodBoolean = /*@__PURE__*/ $constructor("ZodBoolean", (inst, def) => {
	$ZodBoolean.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean(params) {
	return /* @__PURE__ */ _boolean(ZodBoolean, params);
}
const ZodUndefined = /*@__PURE__*/ $constructor("ZodUndefined", (inst, def) => {
	$ZodUndefined.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => undefinedProcessor(inst, ctx, json, params);
});
function _undefined(params) {
	return /* @__PURE__ */ _undefined$1(ZodUndefined, params);
}
const ZodUnknown = /*@__PURE__*/ $constructor("ZodUnknown", (inst, def) => {
	$ZodUnknown.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => void 0;
});
function unknown() {
	return /* @__PURE__ */ _unknown(ZodUnknown);
}
const ZodNever = /*@__PURE__*/ $constructor("ZodNever", (inst, def) => {
	$ZodNever.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
	return /* @__PURE__ */ _never(ZodNever, params);
}
const ZodArray = /*@__PURE__*/ $constructor("ZodArray", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodArray.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
	inst.element = def.element;
}, {
	min(n, params) {
		return this.check(/* @__PURE__ */ _minLength(n, params));
	},
	nonempty(params) {
		return this.check(/* @__PURE__ */ _minLength(1, params));
	},
	max(n, params) {
		return this.check(/* @__PURE__ */ _maxLength(n, params));
	},
	length(n, params) {
		return this.check(/* @__PURE__ */ _length(n, params));
	},
	unwrap() {
		return this.element;
	}
});
function array(element, params) {
	return /* @__PURE__ */ _array(ZodArray, element, params);
}
const ZodObject = /*@__PURE__*/ $constructor("ZodObject", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodObjectJIT.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
	installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
	keyof() {
		return _enum(Object.keys(this._zod.def.shape));
	},
	catchall(catchall) {
		return this.clone(mergeDefs(this._zod.def, { catchall }));
	},
	passthrough() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	loose() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	strict() {
		return this.clone(mergeDefs(this._zod.def, { catchall: never() }));
	},
	strip() {
		return this.clone(mergeDefs(this._zod.def, { catchall: void 0 }));
	},
	extend(incoming) {
		return extend(this, incoming);
	},
	safeExtend(incoming) {
		return safeExtend(this, incoming);
	},
	merge(other) {
		return merge(this, other);
	},
	pick(mask) {
		return pick(this, mask);
	},
	omit(mask) {
		return omit(this, mask);
	},
	partial(...args) {
		return partial(ZodOptional, this, args[0]);
	},
	exactPartial(...args) {
		return partial(ZodExactOptional, this, args[0], "exactPartial");
	},
	required(...args) {
		return required(ZodNonOptional, this, args[0]);
	}
});
function object(shape, params) {
	const def = {
		type: "object",
		shape: shape ?? {},
		...normalizeParams(params)
	};
	return new ZodObject(def);
}
function strictObject(shape, params) {
	return new ZodObject({
		type: "object",
		shape,
		catchall: never(),
		...normalizeParams(params)
	});
}
const ZodUnion = /*@__PURE__*/ $constructor("ZodUnion", (inst, def) => {
	$ZodUnion.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
	inst.options = def.options;
});
function union(options, params) {
	return new ZodUnion({
		type: "union",
		options,
		...normalizeParams(params)
	});
}
const ZodDiscriminatedUnion = /*@__PURE__*/ $constructor("ZodDiscriminatedUnion", (inst, def) => {
	ZodUnion.init(inst, def);
	$ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
	return new ZodDiscriminatedUnion({
		type: "union",
		options,
		discriminator,
		...normalizeParams(params)
	});
}
const ZodIntersection = /*@__PURE__*/ $constructor("ZodIntersection", (inst, def) => {
	$ZodIntersection.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
	return new ZodIntersection({
		type: "intersection",
		left,
		right
	});
}
const ZodTuple = /*@__PURE__*/ $constructor("ZodTuple", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTuple.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => tupleProcessor(inst, ctx, json, params);
}, {
	rest(rest) {
		return this.clone({
			...this._zod.def,
			rest
		});
	},
	partial() {
		const def = this._zod.def;
		if (def.checks?.length) throw new Error(".partial() cannot be used on tuple schemas containing refinements");
		return this.clone({
			...def,
			items: def.items.map((item) => new ZodOptional({
				type: "optional",
				innerType: item
			}))
		});
	}
});
function tuple(items, _paramsOrRest, _params) {
	const hasRest = _paramsOrRest instanceof $ZodType;
	return new ZodTuple({
		type: "tuple",
		items,
		rest: hasRest ? _paramsOrRest : null,
		...normalizeParams(hasRest ? _params : _paramsOrRest)
	});
}
const ZodRecord = /*@__PURE__*/ $constructor("ZodRecord", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodRecord.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
	inst.keyType = def.keyType;
	inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
	if (!valueType || !valueType._zod) return new ZodRecord({
		type: "record",
		keyType: string(),
		valueType: keyType,
		...normalizeParams(valueType)
	});
	return new ZodRecord({
		type: "record",
		keyType,
		valueType,
		...normalizeParams(params)
	});
}
const ZodEnum = /*@__PURE__*/ $constructor("ZodEnum", (inst, def) => {
	$ZodEnum.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
	inst.enum = def.entries;
	inst.options = [...inst._zod.values];
	const keys = new Set(Object.keys(def.entries));
	inst.extract = (values, params) => {
		const newEntries = {};
		for (const value of values) if (keys.has(value)) newEntries[value] = def.entries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
	inst.exclude = (values, params) => {
		const newEntries = { ...def.entries };
		for (const value of values) if (keys.has(value)) delete newEntries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
});
function _enum(values, params) {
	const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
	return new ZodEnum({
		type: "enum",
		entries,
		...normalizeParams(params)
	});
}
const ZodLiteral = /*@__PURE__*/ $constructor("ZodLiteral", (inst, def) => {
	$ZodLiteral.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
	inst.values = new Set(def.values);
	Object.defineProperty(inst, "value", { get() {
		if (def.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return def.values[0];
	} });
});
function literal(value, params) {
	return new ZodLiteral({
		type: "literal",
		values: Array.isArray(value) ? value : [value],
		...normalizeParams(params)
	});
}
const ZodTransform = /*@__PURE__*/ $constructor("ZodTransform", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTransform.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
	inst._zod.parse = (payload, _ctx) => {
		if (_ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		payload.addIssue = (issue$1) => {
			if (typeof issue$1 === "string") payload.issues.push(issue(issue$1, payload.value, def));
			else {
				const _issue = issue$1;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = inst);
				payload.issues.push(issue(_issue));
			}
		};
		const output = def.transform(payload.value, payload);
		if (output instanceof Promise) return output.then((output) => {
			payload.value = output;
			return payload;
		});
		payload.value = output;
		return payload;
	};
});
function transform(fn) {
	return new ZodTransform({
		type: "transform",
		transform: fn
	});
}
const ZodOptional = /*@__PURE__*/ $constructor("ZodOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
	return new ZodOptional({
		type: "optional",
		innerType
	});
}
const ZodExactOptional = /*@__PURE__*/ $constructor("ZodExactOptional", (inst, def) => {
	$ZodExactOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
	return new ZodExactOptional({
		type: "optional",
		innerType
	});
}
const ZodNullable = /*@__PURE__*/ $constructor("ZodNullable", (inst, def) => {
	$ZodNullable.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
	return new ZodNullable({
		type: "nullable",
		innerType
	});
}
const ZodDefault = /*@__PURE__*/ $constructor("ZodDefault", (inst, def) => {
	$ZodDefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
	return new ZodDefault({
		type: "default",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
const ZodPrefault = /*@__PURE__*/ $constructor("ZodPrefault", (inst, def) => {
	$ZodPrefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
	return new ZodPrefault({
		type: "prefault",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
const ZodNonOptional = /*@__PURE__*/ $constructor("ZodNonOptional", (inst, def) => {
	$ZodNonOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
	return new ZodNonOptional({
		type: "nonoptional",
		innerType,
		...normalizeParams(params)
	});
}
const ZodCatch = /*@__PURE__*/ $constructor("ZodCatch", (inst, def) => {
	$ZodCatch.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
	return new ZodCatch({
		type: "catch",
		innerType,
		catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
	});
}
const ZodPipe = /*@__PURE__*/ $constructor("ZodPipe", (inst, def) => {
	$ZodPipe.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
	inst.in = def.in;
	inst.out = def.out;
});
function pipe(in_, out) {
	return new ZodPipe({
		type: "pipe",
		in: in_,
		out
	});
}
const ZodReadonly = /*@__PURE__*/ $constructor("ZodReadonly", (inst, def) => {
	$ZodReadonly.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
	return new ZodReadonly({
		type: "readonly",
		innerType
	});
}
const ZodCustom = /*@__PURE__*/ $constructor("ZodCustom", (inst, def) => {
	$ZodCustom.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
	return /* @__PURE__ */ _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
	return /* @__PURE__ */ _superRefine(fn, params);
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/coerce.js
function number(params) {
	return /* @__PURE__ */ _coercedNumber(ZodNumber, params);
}
const AiFindingSchema = strictObject({
	verdict: _enum([
		"aligned",
		"misaligned",
		"mixed",
		"insufficient_context"
	]),
	evidence: string().trim().min(1).max(400)
});
const AiAnalysisStateSchema = object({ status: _enum([
	"pending",
	"unavailable",
	"stale"
]) });
const AiVerdictSchema = object({
	status: literal("analyzed"),
	verdict: AiFindingSchema.shape.verdict
});
discriminatedUnion("status", [AiAnalysisStateSchema, AiVerdictSchema]);
const AiAnalysisSchema = discriminatedUnion("status", [AiAnalysisStateSchema, AiVerdictSchema.extend({ evidence: AiFindingSchema.shape.evidence })]);
const AiCoverageSchema = object({
	eligible: number$1().int().nonnegative(),
	analyzed: number$1().int().nonnegative(),
	flagged: number$1().int().nonnegative(),
	processing: boolean().optional(),
	pending: number$1().int().nonnegative()
});
const AiSettingsUpdateSchema = strictObject({
	enabled: boolean(),
	suites: array(string().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/)).max(250),
	revision: number$1().int().nonnegative()
});
const AiSettingsSchema = object({
	...AiSettingsUpdateSchema.shape,
	available: boolean()
});
// ../../packages/shared/src/api/endpoint.ts
/** The path with its parameters filled in, each URI-encoded. */
function endpointPath(endpoint, params = {}) {
	return endpoint.path.replace(/\{(\w+)\}/g, (_, name) => {
		if (!(name in params)) throw new Error(`${endpoint.id}: missing path parameter "${name}"`);
		return encodeURIComponent(String(params[name]));
	});
}
const AutoTopUpAmount = number$1().int().min(2500).max(99999999);
const AutoTopUpSetupSchema = object({
	amount: AutoTopUpAmount,
	threshold: number$1().int().positive().max(1e7),
	monthly_limit: AutoTopUpAmount
});
const AutoTopUpRequestSchema = discriminatedUnion("action", [
	AutoTopUpSetupSchema.extend({ action: literal("enable") }),
	object({ action: literal("disable") }),
	object({
		action: literal("activate"),
		consent_id: uuid()
	})
]);
const AutoTopUpResponseSchema = object({ url: url().nullable() });
const AutoTopUpStatusSchema = discriminatedUnion("status", [AutoTopUpSetupSchema.extend({ status: _enum([
	"setup",
	"enabled",
	"paused",
	"off"
]) }), AutoTopUpSetupSchema.extend({
	status: literal("ready"),
	consent_id: uuid()
})]);
/**
* Billing's API shapes (docs/billing.md): an organization's month against its free allowance, its
* paid credits, the packs for sale, and the staff grant. Credits are screenshots: one pays for one
* screenshot registered in a build.
*/
/** `YYYY-MM-DD`, a UTC day. */
const Day = string().regex(/^\d{4}-\d{2}-\d{2}$/);
const Count = number$1().int().nonnegative();
/** A credit pack for sale: one Stripe price, by its lookup key (`infra/stripe/catalog.json`). */
const CreditPackSchema = object({
	/** The price's lookup key, e.g. `credits_small_v3`: what a checkout names. */
	id: string(),
	credits: number$1().int().positive(),
	/** In the currency's smallest unit (cents). */
	amount: number$1().int().positive(),
	currency: string()
});
const CreditEntrySchema = object({
	kind: _enum([
		"purchase",
		"grant",
		"refund",
		"dispute",
		"expiry"
	]),
	/** The change to the paid balance: positive for purchases and grants, negative for reversals and expiry. */
	credits: number$1().int(),
	created_at: number$1().int(),
	/** A grant's reason, or what a reversal was for. */
	reason: string().nullable()
});
/**
* Paid credits from one purchase or grant: a lot. Each expires on its own date (a purchase 12 months
* after it was bought, a grant when staff chose, or never), and builds use the lot closest to
* expiry first.
*/
const CreditLotSchema = object({
	kind: _enum(["purchase", "grant"]),
	/** What the lot started with. */
	credits: number$1().int().positive(),
	/** What is left of it: refunds, use and expiry take it down. */
	remaining: Count,
	created_at: number$1().int(),
	/** When what is left expires; null for a grant that never does. */
	expires_at: number$1().int().nullable(),
	/** A purchase's pack, or a grant's reason. */
	reason: string().nullable()
});
const BillingSummarySchema = object({
	org: object({
		id: string(),
		slug: string(),
		name: string()
	}),
	/** This UTC calendar month: screenshots charged so far, split into free and paid. */
	month: object({
		start: Day,
		/** The first day of next month, when the free allowance starts again. */
		resets: Day,
		screenshots: Count,
		free: Count,
		paid: Count
	}),
	/**
	* The monthly free allowance: 10,000 screenshots while the organization keeps the GitHub App
	* installation it claimed the allowance with active, otherwise none.
	*/
	free: object({
		eligible: boolean(),
		allowance: Count,
		remaining: Count
	}),
	/** Paid credits left. Negative when builds already under way used more than there was: the next pack pays that first. */
	balance: number$1().int(),
	/** Free and paid screenshots left this month; a build is refused when this can't cover it. */
	available: number$1().int(),
	/** The person may buy packs and open the payment portal: an owner or admin. */
	can_manage: boolean(),
	/** Whether packs can be bought here, and if not, why. */
	checkout: object({
		available: boolean(),
		message: string().nullable(),
		/** Server time in Unix milliseconds, used when starting a Checkout attempt. */
		server_time_ms: Count.optional()
	}),
	/** Whether the Stripe customer portal (receipts, saved cards) can be opened: after the first purchase. */
	portal: boolean(),
	auto_top_up: AutoTopUpStatusSchema.nullable().optional(),
	packs: array(CreditPackSchema),
	/** The lots with credits left, the one used next first: the soonest to expire. */
	lots: array(CreditLotSchema),
	/**
	* Paid credits that expire within 30 days (the first reminder) and when the first of them do,
	* and `overdue`: credits past their expiry that the daily job hasn't written off yet (it does
	* at its next run with a quiet ledger). Null when there are neither.
	*/
	expiring_soon: object({
		credits: Count,
		first_expires_at: number$1().int().nullable(),
		overdue: Count
	}).nullable(),
	/** Whether the buyer is emailed before credits expire here: false where billing email is off. */
	reminders: boolean(),
	/** The latest purchases, grants, reversals and expiries, newest first. */
	entries: array(CreditEntrySchema)
});
const CheckoutAttemptRequestSchema = object({
	pack: string().min(1).max(100),
	/** Server-aligned Unix milliseconds, then a random UUID v4. */
	attempt_id: string().regex(/^[0-9]{13}\.[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
});
/** A Stripe-hosted page to send the browser to: Checkout, or the customer portal. */
const RedirectSchema = object({ url: url() });
const StripeEventSchema = object({
	id: string().min(1),
	type: string().min(1),
	data: object({ object: record(string(), unknown()) })
});
const StripeReceiptSchema = object({
	/** False for a redelivery of an event already applied. */
	applied: boolean(),
	event: string()
});
// ../../packages/shared/src/limits.ts
/** Hard limits that protect the service regardless of plan. See issue #1, "Limits". */
const LIMITS = {
	screenshotsPerBuild: 5e3,
	maxWidth: 4096,
	/** Work grows per row too: a 1 px wide image as tall as maxPixels allows costs seconds of CPU. */
	maxHeight: 65536,
	maxPixels: 4e7,
	maxPngBytes: 26214400,
	imagesPerPack: 1e3,
	maxPackBytes: 50331648,
	/** Includes the first request. Retries also consume ingress, even if the pack was already stored. */
	packAttemptsPerImage: 8,
	maxJsonBodyBytes: 65536,
	maxRegistrationBytes: 33554432,
	maxMcpBodyBytes: 524288,
	maxGithubWebhookBytes: 26214400,
	maxStripeWebhookBytes: 1048576,
	/** The bounded JSON manifest precedes the PNGs. 1,000 entries fit in this cap. */
	maxPackManifestBytes: 131072,
	ignoreRectsPerScreenshot: 32,
	maxShards: 64,
	maxAncestors: 200,
	/** A build that has not finalized by then expires. */
	finalizeDeadlineMs: 216e5,
	/**
	* A build still diffing this long after it finalized completes anyway: pairs not compared by
	* then are errors, which ask for review. The diff consumer's worst case is about 25 minutes:
	* a 25-pair message splits on each second attempt (25, 13, 7, 4, 2, 1: five failed attempts and
	* five 30 s retry delays), the one pair is tried six times (max_retries 5, five 30 s delays),
	* and the dead-letter consumer tries six more times (five 30 s delays): 17 attempts of at most a
	* minute (the 60 s CPU limit) plus 7.5 minutes of delays. An hour more than doubles that, and
	* also catches a message dropped unparsed or a dead letter that couldn't be recorded.
	*/
	diffDeadlineMs: 36e5,
	/**
	* A re-run build (`rerun_of`) takes the shards that haven't registered from the previous attempt
	* once nothing has registered or finalized for its settle window: at least this, plus how long
	* the previous attempt's shards took to arrive, at most `rerunSettleMaxMs`.
	*/
	rerunSettleMinMs: 3e5,
	rerunSettleMaxMs: 18e5
};
/** Approximate request limits per Cloudflare location. Hard upload budgets are enforced separately. */
const TRAFFIC_LIMITS = {
	api: 600,
	mcp: 120,
	forkPreview: 20,
	period: 60
};
// ../../packages/shared/src/bytes.ts
/** SHA-256 of some bytes, as lowercase hex. */
async function sha256Hex(bytes) {
	return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
}
function toHex(bytes) {
	let out = "";
	for (const byte of bytes) out += byte.toString(16).padStart(2, "0");
	return out;
}
function concat(parts) {
	const out = new Uint8Array(parts.reduce((total, part) => total + part.length, 0));
	let offset = 0;
	for (const part of parts) {
		out.set(part, offset);
		offset += part.length;
	}
	return out;
}
// ../../packages/shared/src/diagnostics.ts
/** Bounded observations made by the capture SDK. Application-specific readiness is known by the test. */
const CAPTURE_WAITS = [
	"networkIdle",
	"assets",
	"media",
	"layout",
	"domSettle"
];
const waits = array(_enum(CAPTURE_WAITS)).max(CAPTURE_WAITS.length).refine((stages) => new Set(stages).size === stages.length);
/** Null represents a non-finite caller setting (for example, unlimited layout checks). */
const CaptureWaitSettingsSchema = object({
	networkIdleTimeout: number$1().nullable(),
	assetTimeout: number$1().nullable(),
	layoutChecks: number$1().nullable(),
	layoutInterval: number$1().nullable(),
	settleMs: number$1().nullable(),
	settleTimeout: number$1().nullable()
});
const motion = _enum([
	"unchecked",
	"none",
	"ignored_only",
	"outside_ignore",
	"geometry_changed",
	"unavailable"
]);
const ExternalMediaSchema = object({
	origin: string().max(255).refine((value) => {
		const url = URL.parse(value);
		return url !== null && (url.protocol === "http:" || url.protocol === "https:") && url.origin === value;
	}),
	type: _enum([
		"image",
		"video",
		"iframe"
	])
});
const environmentValue = string().regex(/^[\w.+-]{1,128}$/);
const reportedEnvironmentValue = environmentValue.refine((value) => value.toLowerCase() !== "unknown", "Omit unknown environment details");
const RendererEnvironmentSchema = object({
	os: reportedEnvironmentValue,
	os_release: reportedEnvironmentValue.optional(),
	arch: reportedEnvironmentValue.optional()
});
const CaptureEnvironmentSchema = object({
	browser: object({
		name: reportedEnvironmentValue,
		version: reportedEnvironmentValue
	}).nullable(),
	viewport: object({
		width: number$1().int().positive(),
		height: number$1().int().positive(),
		device_scale_factor: number$1().positive()
	}),
	runner: object({
		os: environmentValue,
		os_release: environmentValue.nullable(),
		arch: environmentValue
	}),
	/** Renderer host details supplied by the caller that provisions the browser. */
	renderer: RendererEnvironmentSchema.nullable()
});
const CaptureEvidenceSchema = object({
	version: literal(1),
	target: _enum([
		"viewport",
		"full_page",
		"locator"
	]),
	width: number$1().int().positive(),
	height: number$1().int().positive(),
	environment: CaptureEnvironmentSchema.optional(),
	geometry: object({
		document_origin_css: tuple([number$1(), number$1()]).nullable(),
		device_scale_factor: number$1().positive()
	}).optional(),
	frames_sampled: union([literal(1), literal(2)]),
	readiness: object({
		checked: waits,
		settings: CaptureWaitSettingsSchema.optional(),
		timed_out: waits,
		/** Checks that returned without reaching their readiness condition or deadline. */
		unmet: waits.optional(),
		application: literal("unknown"),
		unstabilized_frames: number$1().int().positive().optional(),
		unfrozen_images: number$1().int().positive().optional()
	}).refine((record) => [...record.timed_out, ...record.unmet ?? []].every((stage) => record.checked.includes(stage))),
	motion,
	external_media: array(ExternalMediaSchema).max(8).optional()
}).refine((record) => record.frames_sampled === 1 ? record.motion === "unchecked" || record.motion === "geometry_changed" : record.motion !== "unchecked");
/** Rerun from the original working directory. Paths and titles stay local by default. */
const text = string().min(1).max(1024).regex(/^[^\p{Cc}]+$/u);
const relativeFile = text.refine((value) => !/^(?:\/|[a-z]:)|\\|(?:^|\/)\.\.(?:\/|$)/i.test(value));
const resourceReference = /(?:\/\/\S|(?:data|blob):|[a-z][a-z\d+.-]*:\S|[?&][^\s=]+=)/i;
/** Ladle source locations are relative to the project that built meta.json. */
const localPath = relativeFile.refine((path) => !/[:?#&]|\/\//.test(path));
const viewportSpec = string().regex(/^[\w.-]+=\d+x\d+(?:@\d+(?:\.\d+)?)?$/);
const storyId = relativeFile.regex(/^[^*:?"<>|]+$/).refine((id) => !resourceReference.test(id));
const LadleLocationSchema = object({
	file: localPath,
	line: number$1().int().positive()
});
const LadleReplaySchema = object({
	/** A checkout-relative build directory or a local development server origin. */
	source: union([localPath, string().regex(/^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?\/?$/)]),
	viewports: array(viewportSpec).max(128).optional(),
	timeout: number$1().min(1).optional(),
	single_frame: literal(true).optional()
});
const LadleCaptureSchema = object({
	story: storyId,
	location: LadleLocationSchema.optional(),
	replay: LadleReplaySchema.optional()
});
const storybookModeName = string().regex(/^[\w-][\w.-]*$/, "mode names may use letters, numbers, underscores, hyphens and non-leading dots");
const storybookGlobals = record(string().regex(/^[\w-]+$/, "global names may use letters, numbers, underscores and hyphens"), string().regex(/^[\w -]+$/, "global values may use letters, numbers, spaces, underscores and hyphens").refine((value) => !/^-?\d+$/.test(value), "Storybook converts numeric strings in URLs to numbers. Use a non-numeric global value.")).refine((globals) => Object.keys(globals).length > 0, "each mode needs at least one Storybook global");
record(storybookModeName, storybookGlobals);
const StorybookCaptureSchema = object({
	story: storyId,
	replay: object({
		source: localPath,
		viewport: viewportSpec,
		mode: object({
			name: storybookModeName,
			globals: storybookGlobals
		}).optional(),
		timeout: number$1().min(1).max(0x7fffffff).optional(),
		single_frame: boolean(),
		full_page: boolean()
	}).optional()
});
const CaptureRerunSchema = object({
	config: relativeFile.nullable(),
	file: relativeFile,
	line: number$1().int().positive(),
	project: string().max(256).regex(/^[^\p{Cc}]*$/u),
	title_path: array(text).min(1).max(40),
	/** Known empty tag set, so an exact grep cannot also match title or tag text from another test. */
	untagged: literal(true).optional()
});
/** Suppress all replay fields together when a private URL could be disclosed by the selector. */
const ReportableCaptureRerunSchema = CaptureRerunSchema.refine((rerun) => {
	const paths = [rerun.file, rerun.config ?? rerun.file];
	return paths.every((path) => !/[:?#]/.test(path)) && [
		...paths,
		rerun.project,
		...rerun.title_path
	].every((value) => !resourceReference.test(value));
}, "a replay selector must not contain URLs or signed resource parameters");
// ../../packages/shared/src/schemas.ts
const Sha256Schema = string().regex(/^[0-9a-f]{64}$/, "must be a lowercase hex SHA-256");
const CommitShaSchema = string().regex(/^[0-9a-f]{40}([0-9a-f]{24})?$/, "must be a full git commit SHA");
/** A suite name: its own set of baselines, e.g. "pages" or "components". */
const SuiteSchema = string().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, "lowercase letters, digits, '.', '_' and '-'");
/** A screenshot name, e.g. "pages/home/desktop". Printable, no leading or trailing slash. */
const ScreenshotNameSchema = string().min(1).max(300).regex(/^[^\s/\p{Cc}][^\p{Cc}]*$/u, "printable characters, not starting with '/' or whitespace").refine((name) => !name.endsWith("/"), "must not end with '/'");
const BranchSchema = string().min(1).max(255);
/** `[x, y, width, height]` in pixels. */
const RectSchema = tuple([
	number$1().int().nonnegative(),
	number$1().int().nonnegative(),
	number$1().int().positive(),
	number$1().int().positive()
]);
/** Selectors containing URLs, non-portable paths or oversized titles are useful only in the local report. */
const SharedCaptureRerunSchema = ReportableCaptureRerunSchema.refine((rerun) => JSON.stringify(rerun).length <= 2048, "selectors shared with reviewers must fit in 2048 characters");
/** The public subset of a capture sidecar. Frame files stay local. The test selector is optional. */
const captureFields = {
	/** An opaque hash of the local Playwright project, available independently of replay sharing. */
	capture_project: Sha256Schema.optional(),
	capture_evidence: CaptureEvidenceSchema.optional(),
	rerun_selector: SharedCaptureRerunSchema.optional()
};
/** A diagnostic record describes the stored PNG, in the crop and device scale of that capture. */
function captureSizeMatches(shot) {
	const evidence = shot.capture_evidence;
	return evidence === void 0 || evidence.width === shot.width && evidence.height === shot.height;
}
const ScreenshotEntrySchema = object({
	...captureFields,
	name: ScreenshotNameSchema,
	sha256: Sha256Schema,
	width: number$1().int().min(1).max(LIMITS.maxWidth),
	height: number$1().int().min(1).max(LIMITS.maxHeight),
	ignore: array(RectSchema).max(LIMITS.ignoreRectsPerScreenshot).default([]),
	meta: record(string().max(64), union([
		string().max(256),
		number$1(),
		boolean()
	])).optional()
}).refine(captureSizeMatches, "capture evidence dimensions must match the PNG");
/**
* Where a pull request build's result goes on GitHub. `head_sha` is the pull request's head commit
* (`pull_request.head.sha` in the event), which the check run is posted on: on a `pull_request` run
* the rendered commit is the merge commit GitHub creates, which the pull request doesn't show.
*/
const GitHubContextSchema = object({
	head_sha: CommitShaSchema,
	pr: number$1().int().positive(),
	/** The pull request's title (`pull_request.title` in the event), shown in the review UI's lists. */
	title: string().trim().min(1).max(256).optional(),
	/**
	* When GitHub last updated the pull request as the event saw it (`pull_request.updated_at`, ms):
	* the newest title wins, whether it came with an upload or the `pull_request` webhook. Without it,
	* the title is kept only while none is recorded.
	*/
	title_at: number$1().int().nonnegative().optional()
});
const ForkPreviewSettingsSchema = object({ allow_fork_previews: boolean() });
const ForkPreviewRequestSchema = strictObject({
	repository: string().max(200).regex(/^[a-zA-Z0-9_-]+\/[a-zA-Z0-9_.-]+$/),
	run: number$1().int().positive(),
	attempt: number$1().int().positive(),
	pr: number$1().int().positive(),
	suite: SuiteSchema,
	head: CommitShaSchema,
	artifact: number$1().int().positive(),
	proof: Sha256Schema
});
const ForkPreviewReceiptSchema = object({ token: string().regex(new RegExp(`^vtfork_[A-Za-z0-9._-]+$`)) });
async function forkProofName({ attempt, pr, suite, proof }) {
	return `visualtests-proof-${attempt}-${pr}-${suite}-${await sha256Hex(new TextEncoder().encode(proof))}`;
}
const CreateBuildSchema = object({
	suite: SuiteSchema,
	mode: _enum(["full", "subset"]).optional(),
	allow_mass_removal: boolean().optional(),
	commit: CommitShaSchema,
	branch: BranchSchema,
	base_branch: BranchSchema.optional(),
	/** The pull request; `github.pr` sets it too. */
	pr: number$1().int().positive().optional(),
	/** First-parent ancestors of the rendered commit, nearest first. */
	ancestors: array(CommitShaSchema).max(LIMITS.maxAncestors).default([]),
	/** Restrict standalone reference candidates to captures on this build's branch. */
	ancestor_scope: literal("same_branch").optional(),
	shards: number$1().int().min(1).max(LIMITS.maxShards).default(1),
	/** The same nonce joins the same build, so a re-run shard doesn't start a new one. */
	nonce: string().min(1).max(200).optional(),
	/**
	* The nonce of the previous attempt's build, when this build is a CI re-run (GitHub Actions
	* attempt N names attempt N-1's). Shards that don't upload to this build within its settle
	* window are reused from that build (docs/github.md, "Re-runs").
	*/
	rerun_of: string().min(1).max(200).optional(),
	/** For a pull request build: the head commit its check run goes on. */
	github: GitHubContextSchema.optional(),
	/**
	* How many screenshots this upload will register (this shard's, when sharded). A new build
	* is refused up front when this month's free allowance and the paid credits can't cover
	* them (`402 credits_exhausted`); without it, when nothing is left (docs/billing.md).
	*/
	screenshots: number$1().int().min(1).max(LIMITS.screenshotsPerBuild).optional()
}).refine((build) => build.github === void 0 || build.pr === void 0 || build.pr === build.github.pr, {
	message: "pr and github.pr name different pull requests",
	path: ["github", "pr"]
}).refine((build) => build.ancestor_scope === void 0 || build.pr === void 0 && build.github === void 0, {
	message: "ancestor_scope is only available outside pull requests",
	path: ["ancestor_scope"]
}).refine((build) => build.rerun_of === void 0 || build.nonce !== void 0 && build.nonce !== build.rerun_of, {
	message: "rerun_of needs a nonce of this build's own, other than the one it names",
	path: ["rerun_of"]
}).refine((build) => build.mode !== "subset" || !build.allow_mass_removal, {
	message: "allow_mass_removal is only available for full builds",
	path: ["allow_mass_removal"]
});
const RegisterShardSchema = object({ screenshots: array(ScreenshotEntrySchema.superRefine(({ width, height }, ctx) => {
	if (width * height > LIMITS.maxPixels) ctx.addIssue({
		code: "custom",
		message: `${width}x${height} is over the ${LIMITS.maxPixels} pixel limit`
	});
})).max(LIMITS.screenshotsPerBuild).refine((entries) => new Set(entries.map((entry) => entry.name)).size === entries.length, "names must be unique") });
object({
	version: literal(2),
	images: array(object({
		sha256: Sha256Schema,
		length: number$1().int().min(33).max(LIMITS.maxPngBytes)
	})).min(1).max(LIMITS.imagesPerPack)
});
const BUILD_STATUSES = [
	"pending",
	"uploaded",
	"diffing",
	"completing",
	"passed",
	"changes_requested",
	"accepted",
	"rejected",
	"expired",
	"failed",
	"superseded"
];
/** Where one image is stored. */
const LocationSchema = object({
	sha256: Sha256Schema,
	key: string(),
	length: number$1().int().positive(),
	width: number$1().int().positive(),
	height: number$1().int().positive()
});
object({
	version: literal(1),
	build_id: string(),
	shard: number$1().int().nonnegative(),
	screenshots: array(ScreenshotEntrySchema)
});
/** A connected group of changed pixels: its bounding box and how many pixels changed. */
const RegionSchema = object({
	x: number$1().int().nonnegative(),
	y: number$1().int().nonnegative(),
	w: number$1().int().positive(),
	h: number$1().int().positive(),
	pixels: number$1().int().positive()
});
object({
	version: literal(1),
	width: number$1().int().positive(),
	height: number$1().int().positive(),
	regions: array(RegionSchema).min(1).max(128)
}).refine(({ width, height, regions }) => regions.every(({ x, y, w, h, pixels }) => x + w <= width && y + h <= height && pixels <= w * h), {
	path: ["regions"],
	message: "Region dimensions and pixel counts must fit the image"
});
const ENTRY_STATUSES = [
	"unchanged",
	"changed",
	"added",
	"removed"
];
const comparisonAge = number$1().int().min(1).max(20);
const historyCount = number$1().int().min(0).max(20);
const RecentComparisonsSchema = object({
	compared: historyCount,
	changes: array(object({
		age: comparisonAge,
		fingerprint: string().optional()
	})).max(20),
	unstable: array(comparisonAge).max(20)
});
const SameCommitCaptureSchema = object({
	previous_build_id: string(),
	previous_build_number: number$1().int().positive(),
	outcome: _enum([
		"same_bytes",
		"different_bytes",
		"incomparable"
	])
});
const TestListSchema = array(object({
	name: string(),
	compared: historyCount,
	/** Ages of changes, newest first. Age 1 is the latest successful comparison. */
	changes: array(comparisonAge).max(20),
	/** Largest number of matching diffs, or zero if none repeated. */
	repeated: historyCount,
	unstable: historyCount,
	external_media: CaptureEvidenceSchema.shape.external_media,
	same_commit_capture: SameCommitCaptureSchema.optional()
}));
const ResultEntrySchema = object({
	...captureFields,
	same_commit_capture: SameCommitCaptureSchema.optional(),
	recent_comparisons: RecentComparisonsSchema.optional(),
	name: string(),
	status: _enum(ENTRY_STATUSES),
	head: LocationSchema.nullable(),
	base: LocationSchema.nullable(),
	ignore: array(RectSchema).default([]),
	meta: record(string(), union([
		string(),
		number$1(),
		boolean()
	])).optional(),
	/** Up to 32 reported change regions, largest first. Nearby components can share a box. */
	regions: array(RegionSchema).optional(),
	/** The 1-bit change mask, at the head's size. Only for changed pairs. */
	mask: LocationSchema.optional(),
	/** Optional, versioned navigation geometry for this comparison. */
	region_detail: LocationSchema.optional(),
	/** Absent for legacy results, null for unavailable geometry, zero for a known empty list. */
	region_count: number$1().int().nonnegative().nullable().optional(),
	/** The stored preview of the head, with its actual encoded dimensions. */
	thumb: LocationSchema.optional(),
	/** Equal for identical changes on different screenshots (`fp1_…`); see diff-core's NOTES.md. */
	fingerprint: string().optional(),
	changed_pixels: number$1().int().nonnegative().optional(),
	changed_ratio: number$1().min(0).max(1).optional(),
	size_changed: boolean().optional(),
	/** Why the pair could not be compared. The screenshot then counts as changed, to be reviewed. */
	error: string().optional()
});
const ResultsSchema = object({
	version: literal(1),
	build_id: string(),
	reference_build_id: string().nullable(),
	entries: array(ResultEntrySchema)
});
const CountsSchema = object({
	unchanged: number$1().int().nonnegative(),
	changed: number$1().int().nonnegative(),
	added: number$1().int().nonnegative(),
	removed: number$1().int().nonnegative()
});
const DECISIONS = ["approved", "rejected"];
/** Annotations use original screenshot pixels. A single pixel is a pin. */
const MAX_COMMENT_LENGTH = 2e3;
const ReviewerSubjectSchema = string().startsWith("user:").min(6).max(200);
const CommentInput = {
	id: uuid(),
	text: string().trim().min(1).max(MAX_COMMENT_LENGTH)
};
const StartAnnotationSchema = strictObject({
	kind: literal("start"),
	rect: RectSchema.optional().describe("Omit to comment on the whole screenshot."),
	...CommentInput
});
const ReplyAnnotationSchema = strictObject({
	kind: literal("reply"),
	thread: uuid(),
	...CommentInput
});
const ResolveAnnotationSchema = strictObject({
	kind: literal("resolve"),
	thread: uuid(),
	resolved: boolean()
});
const AnnotationActionSchema = discriminatedUnion("kind", [
	StartAnnotationSchema.extend({ rect: RectSchema }),
	ReplyAnnotationSchema,
	ResolveAnnotationSchema
]);
const CommentSession = { if_reviewer: ReviewerSubjectSchema };
const SessionAnnotationActionSchema = discriminatedUnion("kind", [
	StartAnnotationSchema.extend(CommentSession),
	ReplyAnnotationSchema.extend(CommentSession),
	ResolveAnnotationSchema.extend(CommentSession)
]);
const AnnotationsSchema = array(object({
	id: uuid(),
	rect: RectSchema,
	whole_screenshot: literal(true).optional().describe("When present, this thread has no image marker. Ignore rect."),
	resolved: boolean(),
	comments: array(object({
		...CommentInput,
		author: string(),
		author_id: string(),
		created_at: number$1().int()
	})).min(1)
}));
const AnnotationSummariesSchema = array(object({
	name: ScreenshotNameSchema,
	open: number$1().int().nonnegative(),
	total: number$1().int().positive(),
	thread: uuid().nullable()
}));
const MAX_DECISIONS_PER_REVIEW = 1e3;
const ReviewDecisionSchema = object({
	name: ScreenshotNameSchema,
	/** The head the reviewer saw; null for a removed screenshot, which has none. */
	head_sha256: Sha256Schema.nullable(),
	/** null clears an earlier decision. */
	decision: _enum(DECISIONS).nullable(),
	reason: string().max(500).optional()
});
/** Where a decision was made: the review UI, the CLI, an agent through MCP, or the API directly. */
const REVIEW_VIA = [
	"ui",
	"cli",
	"mcp",
	"api"
];
const ReviewRequestSchema = object({
	/** Match the build's review_revision (zero if absent). A successful conditional batch always advances it once. */
	if_review_revision: number$1().int().nonnegative().optional(),
	decisions: array(ReviewDecisionSchema).max(MAX_DECISIONS_PER_REVIEW).refine((items) => new Set(items.map((item) => item.name)).size === items.length, "names must be unique"),
	/** Why, for the audit trail and the pull request comment. */
	note: string().min(1).max(500).optional(),
	/**
	* Audit labels the caller declares: where the decisions were made and by which client. Who
	* decided always comes from the credential; the MCP server sets these itself for its agents.
	*/
	via: _enum(REVIEW_VIA).optional(),
	client: string().min(1).max(200).optional()
}).refine(({ decisions, if_review_revision }) => decisions.length > 0 || if_review_revision !== void 0, {
	path: ["decisions"],
	message: "an empty review requires if_review_revision"
}).meta({
	if: { required: ["if_review_revision"] },
	else: { properties: { decisions: { minItems: 1 } } }
});
/** Both pins are required on routes that protect the entire observed decision. */
const SnapshotReviewRequestSchema = ReviewRequestSchema.safeExtend({
	if_review_revision: ReviewRequestSchema.shape.if_review_revision.unwrap(),
	if_decision_snapshot: string().min(1).max(200)
});
/** A browser edit also belongs to the signed-in account that produced it. */
const SessionReviewRequestSchema = SnapshotReviewRequestSchema.safeExtend({ if_reviewer: ReviewerSubjectSchema });
/**
* A re-run build's link to the previous attempt (`rerun_of` at create). Shards that don't register
* by `settles_at` are filled from `build_id` (`inherited_shards`): their screenshots as that build
* registered them, compared with this build's reference.
*/
const RerunSchema = object({
	/** The previous attempt's build, or null when none matched (`refused` says why). */
	build_id: string().nullable(),
	build_number: number$1().int().positive().nullable(),
	/** Shards taken from the previous attempt, because their jobs didn't upload to this build. */
	inherited_shards: array(number$1().int().nonnegative()),
	/** While shards are missing: when they will be taken from the previous attempt. */
	settles_at: number$1().int().nullable(),
	/** Why no shard can be taken from the previous attempt; the build then waits for every shard. */
	refused: string().nullable()
});
/** Shard numbers in words: "shard 1", "shards 0 and 2", "shards 0, 1 and 3". */
function shardList(shards) {
	if (shards.length === 1) return `shard ${shards[0]}`;
	return `shards ${shards.slice(0, -1).join(", ")} and ${shards.at(-1)}`;
}
const ReferenceReasonSchema = discriminatedUnion("code", [
	object({
		code: literal("first_build_of_suite"),
		other_suites: array(SuiteSchema).max(5),
		suggested_suite: SuiteSchema.optional()
	}),
	object({
		code: literal("no_ancestors_sent"),
		fixed_base_branch: BranchSchema.optional()
	}),
	object({
		code: literal("no_ancestor_builds"),
		ancestors_checked: number$1().int().positive()
	})
]);
/** The same explanation in the CLI, the Action job summary and the GitHub check run. */
function referenceExplanation(suite, reason) {
	switch (reason.code) {
		case "first_build_of_suite": {
			const first = `No full build recorded for suite "${suite}". Screenshots are counted as added.`;
			if (!reason.other_suites.length) return first;
			return `${first} Other suites in this repository include ${reason.other_suites.map((name) => `"${name}"`).join(", ")}. ${reason.suggested_suite ? `Did you mean --suite ${reason.suggested_suite}?` : "Check the suite name and repository if you expected a reference."}`;
		}
		case "no_ancestors_sent":
			if (reason.fixed_base_branch !== void 0) return `No baseline for "${suite}" on "${reason.fixed_base_branch}". Run a full build on that branch to establish a baseline.`;
			return `No reference for suite "${suite}". The upload supplied no ancestor commits. Check the checkout depth or supply --ancestor.`;
		case "no_ancestor_builds": return `No reference for suite "${suite}". Ancestor commits checked: ${reason.ancestors_checked}. None has a usable build of this suite. Check the checkout depth and the base branch's uploads.`;
	}
}
/** A caller-reported, versioned SDK identifier for diagnostics. */
const SdkClientSchema = string().max(128).regex(/^@[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*@[0-9A-Za-z][0-9A-Za-z.+-]*$/);
/** A build as the API returns it. */
const BuildSchema = object({
	ai_findings: array(object({
		name: ScreenshotNameSchema,
		result: AiAnalysisSchema
	})).optional(),
	ai_coverage: AiCoverageSchema.optional(),
	id: string(),
	number: number$1().int().positive(),
	suite: string(),
	commit: string(),
	branch: string(),
	base_branch: string().nullable(),
	pr: number$1().int().positive().nullable(),
	/** The pull request's head commit, where its check run is; null without `github` at create. */
	head_sha: string().nullable(),
	/** The SDK that created the build, when it identified itself. */
	client: SdkClientSchema.optional(),
	status: _enum(BUILD_STATUSES),
	/** Present only for an explicitly selected upload. */
	mode: literal("subset").optional(),
	/** Uploaded by untrusted fork CI. Scoped to its own pull request preview. */
	fork_preview: literal(true).optional(),
	/** Full reference size for a completed subset, when it had a reference. */
	reference_screenshots: number$1().int().nonnegative().optional(),
	/** Why a build failed, when it did. */
	error: string().nullable(),
	reference_build_id: string().nullable(),
	/** Absent with a reference or when an older build recorded no reason. */
	reference_reason: ReferenceReasonSchema.optional(),
	shards: number$1().int().positive(),
	shards_registered: array(number$1().int().nonnegative()),
	shards_finalized: array(number$1().int().nonnegative()),
	/** A CI re-run's link to the previous attempt's build; null (or absent) for any other build. */
	rerun: RerunSchema.nullable().optional(),
	counts: CountsSchema,
	/** Advances on a decision change or an accepted conditional batch. Absent before the first edit or on older builds. */
	review_revision: number$1().int().nonnegative().optional(),
	/** Decisions on this build's changes, approved automatically or by a reviewer. */
	review: object({
		approved: number$1().int().nonnegative(),
		rejected: number$1().int().nonnegative()
	}),
	/** Diff work planned for the build, and how much is done. */
	diffs_planned: number$1().int().nonnegative(),
	diffs_done: number$1().int().nonnegative(),
	created_at: number$1().int(),
	finalized_at: number$1().int().nullable(),
	completed_at: number$1().int().nullable()
});
/** Number of screenshots submitted by the build. */
function screenshotTotal(counts) {
	return counts.unchanged + counts.changed + counts.added;
}
/** Number of names present in the reference, including names absent from this build. */
function referenceSize(counts) {
	return counts.removed + counts.changed + counts.unchanged;
}
function removalWarning(counts) {
	return `${counts.removed} of ${referenceSize(counts)} screenshots would be removed. Check for a filtered or incomplete run. If intended, approve the changes in the review or upload a new build with --allow-removals.`;
}
/** Describe subset coverage without treating new names as matches or skipped names as results. */
function subsetCoverage(build) {
	if (build.mode !== "subset") return void 0;
	if (build.completed_at === null) return "Subset build";
	const matched = build.counts.changed + build.counts.unchanged;
	const selected = screenshotTotal(build.counts);
	if (selected === 0) return "Subset build";
	return build.reference_screenshots === void 0 ? `Subset build · ${selected} selected` : `Subset build · ${selected} selected · ${matched} of ${build.reference_screenshots} reference names matched`;
}
/** One screenshot's current decision. */
const DecisionViewSchema = object({
	name: string(),
	decision: _enum(DECISIONS).nullable(),
	source: _enum(["user", "auto"]).nullable(),
	reason: string().nullable(),
	decided_by: string().nullable(),
	decided_at: number$1().int().nullable(),
	/** The audit trail of the decision, when one was recorded: where, which client, and the note. */
	via: _enum(REVIEW_VIA).nullable().optional(),
	client: string().nullable().optional(),
	note: string().nullable().optional()
});
/** An image the browser can load from an authenticated or signed URL. */
const ImageViewSchema = object({
	sha256: string(),
	width: number$1().int().positive(),
	height: number$1().int().positive(),
	url: string()
});
/** One results entry as the review UI sees it. */
const ScreenshotViewSchema = DecisionViewSchema.extend({
	/** Display label only when the capture identifies its tool. The uploader can be a different client. */
	capture_tool: string().min(1).max(64).optional(),
	ai_analysis: AiAnalysisSchema.optional(),
	...captureFields,
	status: _enum(ENTRY_STATUSES),
	head: ImageViewSchema.nullable(),
	base: ImageViewSchema.nullable(),
	ignore: array(RectSchema),
	meta: record(string(), union([
		string(),
		number$1(),
		boolean()
	])).optional(),
	/** From the diff engine, as on results entries: see `ResultEntrySchema`. */
	regions: array(RegionSchema).optional(),
	/** URLs for the change mask and the head's thumbnail. */
	mask_url: string().optional(),
	region_count: ResultEntrySchema.shape.region_count,
	/** A full-page preview. Older clients fall back to the head for cropped previews. */
	thumb_url: string().optional(),
	/** A top crop, with the number of rows covered in the original screenshot. */
	thumb_crop: object({
		url: string(),
		source_height: number$1().int().positive()
	}).optional(),
	fingerprint: string().optional(),
	changed_pixels: number$1().int().nonnegative().optional(),
	changed_ratio: number$1().min(0).max(1).optional(),
	size_changed: boolean().optional(),
	error: string().optional()
});
const ImageRenewalRequestSchema = object({ names: array(ScreenshotNameSchema).min(1).max(32) });
/** Match pending image hints only when the account lookup did not rotate the session. */
const ImageLinksRequestSchema = ImageRenewalRequestSchema.extend({ preload: literal(true).optional() });
const ImageRenewalSchema = object({
	entries: array(ScreenshotViewSchema.pick({
		name: true,
		head: true,
		base: true,
		mask_url: true,
		region_count: true,
		regions: true,
		thumb_url: true,
		thumb_crop: true
	})).min(1).max(32),
	urls_expire_at: number$1().int().positive()
});
const ImageLinksSchema = ImageRenewalSchema.pick({ entries: true });
const summaryImage = ImageViewSchema.omit({ url: true }).nullable();
const BuildSummarySchema = object({
	build: BuildSchema,
	entries: array(ScreenshotViewSchema.pick({
		ai_analysis: true,
		name: true,
		status: true,
		decision: true,
		fingerprint: true,
		error: true,
		changed_pixels: true,
		changed_ratio: true,
		size_changed: true
	}).extend({
		head: summaryImage,
		base: summaryImage,
		regions: array(RegionSchema).max(5).optional(),
		region_count: number$1().int().nonnegative().optional()
	})).max(2 * LIMITS.screenshotsPerBuild)
});
const ScreenshotPageSchema = object({
	build: BuildSchema,
	/** Opaque identity of the shared decisions read with this page. Absent on older Workers. */
	decision_snapshot: string().min(1).optional(),
	/** False until the build has results; poll the build and ask again. */
	ready: boolean(),
	entries: array(ScreenshotViewSchema),
	next_cursor: string().nullable(),
	/** Entries that match the filter, across every page. */
	total: number$1().int().nonnegative(),
	/** When the image URLs stop working, in seconds since the epoch. */
	urls_expire_at: number$1().int().nullable(),
	image_access: literal("authenticated").optional()
});
/** Only immutable fields used to group, navigate and compare. No access tokens or private locations. */
const ReviewCatalogEntrySchema = ScreenshotViewSchema.pick({
	capture_tool: true,
	name: true,
	status: true,
	meta: true,
	regions: true,
	region_count: true,
	fingerprint: true,
	changed_pixels: true,
	changed_ratio: true
}).extend({
	head: summaryImage,
	base: summaryImage,
	has_mask: boolean(),
	capture_environment: CaptureEvidenceSchema.shape.environment
});
/** Sparse decisions on a page of immutable renders. An absent name is undecided. */
const ReviewDecisionPageSchema = ScreenshotPageSchema.pick({
	/** The serving API supports authenticated download paths for catalog images. */
	image_access: true,
	build: true,
	ready: true,
	next_cursor: true,
	total: true
}).extend({
	decision_snapshot: string().min(1),
	analysis: array(object({
		name: ScreenshotNameSchema,
		result: AiAnalysisSchema
	})).optional(),
	decisions: array(DecisionViewSchema)
});
const ReviewCatalogPageSchema = ReviewDecisionPageSchema.extend({ entries: array(ReviewCatalogEntrySchema) });
const ReviewResultSchema = object({
	build: BuildSchema,
	decisions: array(DecisionViewSchema),
	/** A session receipt pins the next batch to the decisions just written. */
	decision_snapshot: string().min(1).optional()
});
const SessionReviewResultSchema = ReviewResultSchema.required({ decision_snapshot: true });
/** A pull request's latest build in one suite. */
const SuiteSummarySchema = object({
	suite: string(),
	build: BuildSchema,
	/** Newest build with results, including mass-removal holds beyond the history window. */
	latest_result_number: number$1().int().positive().nullable(),
	/** Earlier builds of this suite in the pull request, newest first. */
	history: array(object({
		id: string(),
		number: number$1().int().positive(),
		status: _enum(BUILD_STATUSES),
		commit: string()
	}))
});
const ReviewProgressSchema = object({
	/** Changed, added and removed screenshots across the latest builds. */
	to_review: number$1().int().nonnegative(),
	approved: number$1().int().nonnegative(),
	rejected: number$1().int().nonnegative(),
	undecided: number$1().int().nonnegative()
});
const PullStateSchema = _enum([
	"open",
	"merged",
	"closed"
]);
const PullViewSchema = object({
	pr: number$1().int().positive(),
	state: PullStateSchema.optional(),
	title: string().nullable().optional(),
	branch: string(),
	commit: string(),
	updated_at: number$1().int(),
	suites: array(SuiteSummarySchema),
	progress: ReviewProgressSchema
});
/**
* One suite's base branch: its builds without a pull request on the suite's `base_branch` setting
* (or, with none set, the branch its base-branch builds were uploaded as, `main` by default), which
* pull requests are compared with.
*/
const BaselineViewSchema = object({
	suite: string(),
	/** The suite's base branch. */
	branch: string(),
	/**
	* The newest base-branch build a pull request can compare with (passed, accepted or with changes
	* requested), or null if none is eligible.
	*/
	baseline: BuildSchema.nullable(),
	/** The newest `BASELINE_RECENT` base-branch builds, whatever their status, newest first. */
	recent: array(BuildSchema)
});
/**
* Organization-wide reads (`/v1/orgs/{org}/…`). Usage is summed from the usage database; pull
* requests are asked of each repository's Durable Object and merged. A repository whose object
* didn't answer is named in `unavailable_repositories`, and the rest is answered without it.
*
* Screenshots are the screenshots each build registered, counted once when its last shard
* finalizes, on that UTC day; changes are its changed, added and removed screenshots, counted when
* it completes. Billing will read the same counters.
*/
const UsageTotalsSchema = object({
	ai_analyzed: number$1().int().nonnegative().optional(),
	builds: number$1().int().nonnegative(),
	screenshots: number$1().int().nonnegative(),
	changes: number$1().int().nonnegative()
});
/** A UTC calendar day, `YYYY-MM-DD`. */
const DaySchema = string().regex(/^\d{4}-\d{2}-\d{2}$/);
const UsageDaySchema = UsageTotalsSchema.extend({ day: DaySchema });
/** A repository of the organization, as organization-wide reads name it. */
const OrgRepoRefSchema = object({
	id: string(),
	slug: string(),
	full_name: string()
});
/** A build, as the overview names it: where it ran and when. */
const OrgBuildRefSchema = object({
	repo: OrgRepoRefSchema,
	id: string(),
	suite: string(),
	/** Its pull request; null for a branch build. */
	pr: number$1().int().positive().nullable(),
	branch: string(),
	created_at: number$1().int(),
	mode: BuildSchema.shape.mode
});
const OrgSummarySchema = object({
	/** The usage-only read skips live repository activity. */
	usage_only: literal(true).optional(),
	org: object({
		id: string(),
		slug: string(),
		name: string()
	}),
	repositories: number$1().int().nonnegative(),
	/**
	* This UTC calendar month so far; `start` is its first day. `repositories`: how many of the
	* organization's repositories built this month.
	*/
	month: UsageTotalsSchema.extend({
		start: DaySchema,
		repositories: number$1().int().nonnegative()
	}),
	all_time: UsageTotalsSchema,
	/** A completed upload included screenshots, even if the usage copy is still being retried. */
	has_screenshot_history: boolean().optional(),
	/** This month's screenshots against the free monthly allowance. */
	free: object({
		allowance: number$1().int().nonnegative(),
		used: number$1().int().nonnegative(),
		remaining: number$1().int().nonnegative(),
		over: number$1().int().nonnegative()
	}),
	/** The paid credit ledger balance, excluding free screenshots. */
	credit_balance: number$1().int(),
	/** Pull requests built in the last `INBOX_DAYS` whose latest build of some suite awaits review. */
	pulls_awaiting_review: number$1().int().nonnegative(),
	/** Slugs of repositories whose pull requests couldn't be read just now: not in `pulls_awaiting_review`. */
	unavailable_repositories: array(string()),
	/** The last `USAGE_SERIES_DAYS` UTC days, oldest first, today last; days without builds are zeros. */
	daily: array(UsageDaySchema),
	/**
	* The organization's newest build among the repositories that answered, of any branch or pull
	* request; null before the first.
	*/
	last_build: OrgBuildRefSchema.nullable()
});
/** One pull request in the organization's inbox. */
const OrgPullSchema = object({
	repo: OrgRepoRefSchema,
	pr: number$1().int().positive(),
	/** Its title on GitHub, when an upload or a webhook has said it; null until then. */
	title: string().nullable(),
	branch: string(),
	commit: string(),
	/** When its latest build was created. */
	updated_at: number$1().int(),
	/** Some suite's latest build has changes nobody has decided on. */
	awaiting_review: boolean(),
	suites: array(object({
		suite: string(),
		build_id: string(),
		number: number$1().int().positive(),
		status: _enum(BUILD_STATUSES)
	})),
	progress: ReviewProgressSchema,
	/** Screenshots in its suites' latest builds, unchanged ones included. */
	screenshots: number$1().int().nonnegative(),
	/**
	* When it was accepted: its latest builds are all accepted or passed, with at least one accepted,
	* and this is when the last of them got there. Null otherwise.
	*/
	accepted_at: number$1().int().nullable(),
	/** When the last decision was made on fully reviewed latest builds. Returned for completed reviews. */
	review_finished_at: number$1().int().optional()
});
const OrgPullPageSchema = object({
	pulls: array(OrgPullSchema),
	/** Confirms the inbox read considered only open pull requests. */
	open_only: literal(true).optional(),
	/** Pass as `cursor` for the next page; null on the last. */
	next_cursor: string().nullable(),
	/** Slugs of repositories whose pull requests couldn't be read just now: missing from this page. */
	unavailable_repositories: array(string())
});
OrgPullPageSchema.extend({ pulls: array(OrgPullSchema.required({ review_finished_at: true })) });
/** Who a credential is, for the UI's header and links. */
const SessionViewSchema = object({
	org: object({
		id: string(),
		slug: string()
	}),
	repo: object({
		id: string(),
		slug: string(),
		full_name: string()
	}),
	scopes: array(_enum(["upload", "review"]))
});
object({ error: object({
	code: string(),
	message: string(),
	details: unknown().optional()
}) });
/** The settings that change what a comparison finds, so they are part of its cache key. */
const DiffSettingsSchema = object({
	threshold: number$1().min(0).max(1),
	include_antialiasing: boolean(),
	min_cluster_pixels: number$1().int().min(0).max(LIMITS.maxPixels),
	max_changed_ratio: number$1().min(0).max(1)
});
/** One suite's settings: the comparison settings, plus how its builds are accepted. */
const SuiteSettingsSchema = DiffSettingsSchema.extend({
	max_removed_ratio: number$1().min(0).max(1),
	base_branch: string().min(1).max(255),
	auto_accept_base_branch: boolean()
});
const SuiteSettingsViewSchema = SuiteSettingsSchema.extend({
	repository_agent_reviews: boolean(),
	/** Compatibility for older readers. The repository policy controls all suites. */
	agent_reviews: boolean().optional()
});
const SuiteSettingsPatchSchema = SuiteSettingsSchema.partial().extend({ base_branch: SuiteSettingsSchema.shape.base_branch.nullable().optional() }).strict();
const RepositoryAgentReviewsSchema = object({ agent_reviews: boolean() });
const RepositoryAgentReviewsUpdateSchema = RepositoryAgentReviewsSchema.extend({ all_suites: literal(true).optional() }).strict();
const RepositoryCheckSettingsSchema = object({ awaiting_review_status: _enum(["action_required", "in_progress"]) });
const RepositoryCheckSettingsUpdateSchema = RepositoryCheckSettingsSchema.strict();
const RepositorySuitesSchema = object({
	agent_reviews: boolean(),
	suites: array(object({
		suite: SuiteSchema,
		base_branch: SuiteSettingsSchema.shape.base_branch,
		fixed_base_branch: SuiteSettingsSchema.shape.base_branch.nullable().optional(),
		/** Compatibility for older readers. Mirrors the repository policy. */
		agent_reviews: boolean().optional()
	}))
});
/**
* One unit of diff work. With a base, the pair is compared; without one (an added screenshot),
* the head is only thumbnailed. `thumb` asks for the head's thumbnail, unless one is stored.
*/
const DiffPairSchema = object({
	/** Repository-issued settings/ignore key, echoed in the receipt. Empty for thumbnail-only work. */
	comparison_key: string(),
	name: string(),
	base: LocationSchema.nullable(),
	head: LocationSchema,
	ignore: array(RectSchema).max(LIMITS.ignoreRectsPerScreenshot),
	thumb: boolean()
});
object({
	version: literal(1),
	org: string(),
	repo: string(),
	build: string(),
	/** Unique per message. A split message's halves are `<chunk>.0` and `<chunk>.1`. */
	chunk: string().regex(/^c_[0-9a-f]{32}(\.[01])*$/),
	settings: DiffSettingsSchema,
	pairs: array(DiffPairSchema).min(1).max(25)
});
object({
	/** The comparison identity from the queued pair. */
	comparison_key: DiffPairSchema.shape.comparison_key,
	base_sha256: Sha256Schema.nullable(),
	head_sha256: Sha256Schema,
	/** This pair supplied a thumbnail. Several results in the same receipt can share a head. */
	produced_thumbnail: literal(true).optional(),
	outcome: _enum([
		"unchanged",
		"changed",
		"error"
	]),
	changed_pixels: number$1().int().nonnegative(),
	changed_ratio: number$1().min(0).max(1),
	size_changed: boolean(),
	fingerprint: string().nullable(),
	/** SHA-256 of the mask PNG, which the consumer stored with this message's results. */
	mask_sha256: Sha256Schema.nullable(),
	region_detail_sha256: Sha256Schema.optional(),
	region_count: number$1().int().nonnegative().nullable().optional(),
	error: string().nullable()
});
// ../../packages/shared/src/api/organization-management.ts
const AssignableRoleSchema = _enum([
	"viewer",
	"member",
	"admin"
]);
const RoleSchema = _enum([...AssignableRoleSchema.options, "owner"]);
const Id = string().min(1).max(128);
const OrganizationMembersSchema = object({
	mode: _enum([
		"invite",
		"directory",
		"unavailable"
	]),
	roles: array(AssignableRoleSchema),
	members: array(object({
		id: Id,
		name: string().nullable(),
		email: email(),
		role: RoleSchema.nullable(),
		directory_managed: boolean(),
		editable: boolean()
	})),
	invitations: array(object({
		id: Id,
		email: email(),
		role: RoleSchema.nullable(),
		state: _enum(["pending", "expired"]),
		editable: boolean()
	}))
});
const MembershipChangeSchema = discriminatedUnion("action", [
	object({
		action: literal("invite"),
		email: email().max(254),
		role: AssignableRoleSchema
	}),
	object({
		action: literal("resend"),
		id: Id
	}),
	object({
		action: literal("cancel"),
		id: Id
	}),
	object({
		action: literal("role"),
		id: Id,
		role: AssignableRoleSchema
	}),
	object({
		action: literal("remove"),
		id: Id
	})
]);
const ApiKeyScopeSchema = _enum(["upload", "review"]);
const CreateApiKeySchema = object({
	name: string().trim().min(1).max(80),
	repository: string().min(1).max(128),
	scopes: array(ApiKeyScopeSchema).min(1).max(2)
});
const ApiKeySchema = object({
	id: Id,
	name: string().nullable(),
	repository: string(),
	creator: string(),
	scopes: array(ApiKeyScopeSchema),
	created_at: number$1().int(),
	last_used_at: number$1().int().nullable()
});
const ApiKeysSchema = object({ keys: array(ApiKeySchema) });
const CreatedApiKeySchema = object({
	key: ApiKeySchema,
	secret: string()
});
const ManagementResultSchema = object({ ok: literal(true) });
// ../../packages/shared/src/github.ts
/** A GitHub id (installation, account, repository), as a decimal string. */
const GitHubIdSchema = string().regex(/^[1-9][0-9]{0,19}$/, "a GitHub id: decimal digits");
const OrgSlugSchema = string().regex(/^[a-z0-9][a-z0-9-]{0,39}$/, "lowercase letters, digits and '-'");
const INSTALLATION_STATES = [
	"active",
	"suspended",
	"deleted"
];
/**
* Whether linking this installation would claim the monthly free allowance (issue #1, "Free
* allowance eligibility"): each GitHub account, installation and organization claims it once.
* `claimed`: this installation's claim belongs to the organization it is linked to.
*/
const FREE_ALLOWANCE_STATES = [
	"available",
	"claimed",
	"unavailable"
];
/** A repository the installation can reach, and whether it is enrolled with us. */
const InstallationRepositorySchema = object({
	github_id: string(),
	full_name: string(),
	/** Our repository, once the installation is linked: its organization and slug, for links. */
	enrolled: object({
		org: string(),
		repo: string(),
		enabled: boolean()
	}).nullable()
});
/** An organization the signed-in person can link an installation to (they own or administer it). */
const LinkableOrganizationSchema = object({
	slug: string(),
	name: string(),
	role: RoleSchema
});
/** What the enrolment page shows for one installation. */
const InstallationViewSchema = object({
	id: string(),
	account: object({
		login: string(),
		type: _enum(["User", "Organization"])
	}),
	state: _enum(INSTALLATION_STATES),
	/** Where on GitHub to change which repositories the app can reach. */
	manage_url: string(),
	/** The organization it is linked to, or null while unlinked. */
	org: object({
		slug: string(),
		name: string()
	}).nullable(),
	repositories: array(InstallationRepositorySchema),
	/** Where the person may link it: organizations they own or administer. */
	organizations: array(LinkableOrganizationSchema),
	/** A new organization's slug and name, from the GitHub account, if the person makes one. */
	suggested: object({
		slug: string(),
		name: string()
	}),
	free_allowance: _enum(FREE_ALLOWANCE_STATES)
});
/** Link to one of the person's organizations, or make a new one (they own it). */
const LinkInstallationSchema = union([object({ org: OrgSlugSchema }), object({ new_org: object({
	slug: OrgSlugSchema,
	name: string().trim().min(1).max(100)
}) })]);
const LinkResultSchema = object({
	installation: InstallationViewSchema,
	/** `claimed` the first time an account, installation and organization link; otherwise `unavailable`. */
	free_allowance: _enum(["claimed", "unavailable"])
});
/** A webhook delivery GitHub sent, as received. Its body is whatever GitHub sent. */
const WebhookPayloadSchema = record(string(), unknown());
const WebhookReceiptSchema = object({
	/** False for events the service doesn't act on; they are acknowledged and dropped. */
	queued: boolean(),
	delivery: string()
});
/** One call the recording fake GitHub received (`GITHUB_MODE=fake`). */
const GitHubCallSchema = object({
	seq: number$1().int().positive(),
	at: number$1().int(),
	method: _enum(["POST", "PATCH"]),
	/** The REST path, as the real client would call it. */
	path: string(),
	/** The JSON body sent. */
	body: record(string(), unknown()),
	/** The status the fake answered with. */
	status: number$1().int(),
	/** The id of the check run or comment it created or updated. */
	id: number$1().int().nullable()
});
const GitHubLogSchema = object({ repositories: array(object({
	org: string(),
	repo: string(),
	full_name: string(),
	calls: array(GitHubCallSchema)
})) });
// ../../packages/shared/src/render.ts
/**
* Rendered images for agents (the MCP server's `view_screenshot`, issue #6 §4): a crop around a
* change, drawn by diff-core's `render`, small enough for a model's context.
*/
/**
* - `overlay`: the head faded, with changed pixels in a tint colour;
* - `side_by_side`: base on the left, head on the right;
* - `head`, `base`: one image as it is;
* - `mask`: the change mask (changed pixels white).
*/
const RENDER_VIEWS = [
	"overlay",
	"side_by_side",
	"head",
	"base",
	"mask"
];
const RENDER_LIMITS = {
	/** The long edge by default: about 1,400 visual tokens, under the models' 1,568 px tier. */
	defaultMaxEdge: 1024,
	/** The most a caller may ask for. */
	maxEdge: 1568,
	/** A rendered PNG larger than this is rendered again, smaller. */
	maxPngBytes: 1048576,
	/** Aggregate original or rendered comparison bytes, before base64. */
	maxInlinePngBytes: 786432,
	/** Context around a region's box when cropping to it, in pixels. */
	regionPad: 48,
	/** Images in one MCP tool result. */
	imagesPerCall: 3
};
/** One rendered PNG, encoded as base64 for the MCP tool result. */
const RenderSchema = object({
	name: string(),
	view: _enum(RENDER_VIEWS),
	mime_type: literal("image/png"),
	/** The PNG, base64. */
	data: string(),
	width: number$1().int().positive(),
	height: number$1().int().positive(),
	bytes: number$1().int().positive(),
	/** The crop actually drawn, `[x, y, w, h]` in head pixels (clamped to the image); null for the whole image. */
	rect: tuple([
		number$1().int(),
		number$1().int(),
		number$1().int(),
		number$1().int()
	]).nullable(),
	/** The size of the image the crop was taken from (the head's, or the base's for `base`). */
	source: object({
		width: number$1().int().positive(),
		height: number$1().int().positive()
	})
});
const RenderComparisonSchema = object({
	images: array(RenderSchema).min(1).max(RENDER_LIMITS.imagesPerCall),
	unavailable: array(object({
		view: _enum([
			"base",
			"head",
			"mask"
		]),
		status: union([literal(404), literal(422)]),
		code: _enum(["image_not_found", "render_failed"]),
		message: string()
	})).max(RENDER_LIMITS.imagesPerCall)
});
/** `"x,y,w,h"`, four non-negative integers with a positive width and height. */
function parseRect(raw) {
	const parts = raw.split(",");
	if (parts.length !== 4 || !parts.every((part) => /^(0|[1-9][0-9]{0,5})$/.test(part))) return null;
	const [x, y, w, h] = parts.map(Number);
	return w > 0 && h > 0 ? [
		x,
		y,
		w,
		h
	] : null;
}
// ../../packages/shared/src/api/permissions.ts
/** Stable product permissions for a person's membership in an organization. */
const PermissionSchema = _enum([
	"builds:read",
	"reviews:decide",
	"comments:write",
	"suites:configure",
	"members:manage",
	"api-keys:manage",
	"billing:manage",
	"sso:configure",
	"installations:link",
	"github:replay"
]);
// ../../packages/shared/src/api/endpoints.ts
const SignInOrganizationsSchema = object({
	attempt: string(),
	organizations: array(object({
		id: string(),
		name: string()
	}))
});
const SignInOptionsSchema = object({ github_direct_fallback: boolean() });
const buildId = {
	schema: string().regex(/^b_[0-9a-f]{32}$/, "a build id: b_ and 32 hex digits"),
	description: "The build's id, `b_` and 32 hex digits.",
	invalid: {
		code: "build_not_found",
		message: (raw) => `no build ${raw} in this repository`
	}
};
const shard = {
	schema: string().regex(/^(0|[1-9][0-9]{0,2})$/).transform(Number),
	description: "The shard's index, from 0.",
	invalid: {
		code: "bad_shard",
		message: () => "shard must be an integer"
	}
};
const suite = {
	schema: SuiteSchema,
	description: "The suite's name.",
	invalid: {
		code: "bad_suite",
		message: () => "not a suite name"
	}
};
/** Can't reject anything; the `invalid` answer is never sent. */
const NEVER_INVALID = {
	code: "bad_request",
	message: () => "invalid query"
};
/** A query string, as given. */
const queryString = (description) => ({
	schema: string().optional(),
	description,
	invalid: NEVER_INVALID
});
/** A query number that is ignored, not rejected, when it doesn't parse. */
const lenientInteger = (description, check) => ({
	schema: number().int().refine(check).optional().catch(void 0),
	description,
	invalid: NEVER_INVALID
});
const HealthSchema = object({ ok: literal(true) });
const BuildListSchema = array(BuildSchema);
const RegisterResultSchema = object({ 
/** The SHA-256 of every image the repository doesn't hold (docs/retention.md): upload these. */
missing: array(Sha256Schema) });
const UploadPackResultSchema = object({
	/** False when every image in the pack was already stored (a retry). */
	stored: boolean(),
	images: number$1().int().positive()
});
const FinalizeResultSchema = object({
	build: BuildSchema,
	/**
	* The page the build is reviewed on: its pull request's, or the build's own. Present when
	* the directory can supply the repository’s names.
	*/
	review_url: url().optional()
});
const LogoutResultSchema = object({ signed_out: literal(true) });
const BillingKindSchema = _enum(["self_serve", "enterprise"]);
/** The signed-in person: who they are, their organizations and roles, and each one's repositories. */
const MeSchema = object({
	/** The GitHub App for this environment, when configured. */
	github_app_slug: string().optional(),
	/** The upload origin when it is configured separately from the browser app. */
	api_url: url().optional(),
	user: object({
		id: string(),
		login: string(),
		email: string().nullable(),
		name: string().nullable(),
		github_user_id: string().nullable(),
		workos_user_id: string().nullable()
	}),
	/** An omitted organization may be temporarily unverifiable. */
	organizations_complete: literal(false).optional(),
	organizations: array(object({
		id: string(),
		slug: string(),
		name: string(),
		billing: BillingKindSchema,
		/** The WorkOS organization holding this organization's SSO connections. */
		workos_org_id: string().nullable(),
		role: RoleSchema,
		permissions: PermissionSchema.array().optional(),
		/** Missing repositories may still be accessible by their exact path. */
		repositories_complete: literal(false).optional(),
		repositories: array(object({
			id: string(),
			slug: string(),
			full_name: string(),
			enabled: boolean()
		}))
	}))
});
const RepositorySetupSchema = object({
	access_url: string().nullable(),
	repositories: array(object({
		slug: string(),
		full_name: string(),
		connected_at: number$1().int(),
		/** GitHub's latest repository update, when available from the installation listing. */
		updated_at: number$1().int().nullable(),
		/** Last UTC day with a finalized upload containing screenshots. */
		last_build_day: string().nullable()
	}))
});
/** `/v1/repos/{org}/{repo}`: a repository a credential can't use is answered as if it didn't exist. */
const SlugSchema = string().regex(/^[\w.-]{1,100}$/);
const repositoryParams = {
	org: {
		schema: SlugSchema,
		description: "The organization's slug.",
		invalid: {
			code: "repository_not_found",
			message: (raw) => `no organization ${raw}`
		}
	},
	repo: {
		schema: SlugSchema,
		description: "The repository's slug within the organization.",
		invalid: {
			code: "repository_not_found",
			message: (raw) => `no repository ${raw}`
		}
	}
};
const DevRepositorySchema = object({
	org: string().regex(/^[a-z0-9-]{1,40}$/),
	/** "owner/name", as GitHub would report it. */
	repo: string().regex(/^[\w.-]+\/(?!\.{1,2}$)[\w.-]+$/),
	/** The GitHub repository id an OIDC token's `repository_id` claim would carry. */
	github_repository_id: string().regex(/^[0-9]{1,20}$/).optional(),
	scopes: array(_enum(["upload", "review"])).default(["upload", "review"]),
	/**
	* Link the repository to this GitHub App installation, recorded as if its webhook had arrived and
	* it had been enrolled, so pull request builds get check runs and a comment (from the recording
	* fake GitHub, under `GITHUB_MODE=fake`).
	*/
	installation: object({
		id: GitHubIdSchema,
		account_id: GitHubIdSchema,
		account_login: string()
	}).optional(),
	/**
	* Credits granted to a new organization, so local builds aren't refused for want of them
	* (docs/billing.md). An organization that already exists keeps what it has. 0 grants none.
	*/
	credits: number$1().int().nonnegative().max(1e9).default(1e8),
	/**
	* People in the organization besides `dev`, each with a role, as if invited: local users with a
	* made-up GitHub identity, whom the fake AuthKit lists. A viewer to sign in as, say. Under the
	* fake AuthKit (and no real GitHub sign-in), adding any approves the organization for early
	* access, so they're admitted. A
	* role given again replaces the last.
	*/
	members: array(object({
		login: string().regex(/^[a-z0-9-]{1,39}$/),
		role: RoleSchema
	})).max(20).default([])
});
const DevRepositoryCreatedSchema = object({
	org_id: string(),
	repo_id: string(),
	github_repository_id: string(),
	review_url: url(),
	/** The only place the token's secret ever appears. */
	token: string()
});
const installation = {
	schema: GitHubIdSchema,
	description: "The GitHub App installation's id, as GitHub's setup URL passes it.",
	invalid: {
		code: "installation_not_found",
		message: (raw) => `no installation ${raw}`
	}
};
/** Days of usage a dev organization is given, as if its repository had built on them (`just seed`). */
const DevUsageSchema = object({ days: array(UsageDaySchema.refine((row) => {
	const at = Date.parse(`${row.day}T00:00:00Z`);
	return !Number.isNaN(at) && new Date(at).toISOString().slice(0, 10) === row.day;
}, {
	message: "not a calendar day",
	path: ["day"]
})).max(62).refine((days) => new Set(days.map((row) => row.day)).size === days.length, "days must be unique") });
const DevResetResultSchema = object({
	repositories: number$1().int().nonnegative(),
	objects: number$1().int().nonnegative()
});
const readBuilds = { name: "builds:read" };
const readComments = {
	name: "builds:read",
	browserOnly: true,
	message: "Sign in to read comments."
};
const buildsList = {
	id: "builds.list",
	method: "GET",
	path: "/v1/builds",
	summary: "Builds, newest first.",
	access: "credential",
	permission: readBuilds,
	query: {
		suite: queryString("Only this suite."),
		branch: queryString("Only this branch."),
		before: lenientInteger("Only builds numbered below this, for paging.", (n) => n > 0),
		limit: lenientInteger("At most this many (1 to 100, default 20).", () => true)
	},
	response: BuildListSchema,
	status: [200],
	errors: []
};
const buildsGet = {
	id: "builds.get",
	method: "GET",
	path: "/v1/builds/{id}",
	summary: "One build. GitHub Actions OIDC can poll builds for its own pull request or branch.",
	access: "credential",
	oidc: true,
	permission: readBuilds,
	params: { id: buildId },
	response: BuildSchema,
	status: [200],
	errors: [
		"pr_mismatch",
		"ref_mismatch",
		"build_not_found"
	]
};
const buildsResults = {
	id: "builds.results",
	method: "GET",
	path: "/v1/builds/{id}/results",
	summary: "Every screenshot of a completed build and how it compares with the reference.",
	access: "credential",
	permission: readBuilds,
	params: { id: buildId },
	response: ResultsSchema,
	status: [200],
	errors: ["results_not_ready"]
};
const buildsTests = {
	...buildsResults,
	id: "builds.tests",
	path: "/v1/builds/{id}/tests",
	summary: "Active screenshots in a build and their recent comparison history on the base branch.",
	response: TestListSchema
};
const MAX_SCREENSHOT_PAGE = 1e3;
const buildsScreenshots = {
	id: "builds.screenshots",
	method: "GET",
	path: "/v1/builds/{id}/screenshots",
	summary: "A page of a build's screenshots for review: results entries, their decisions and signed image URLs. Not ready (`ready: false`) until the build has results.",
	access: "credential",
	permission: readBuilds,
	params: { id: buildId },
	query: {
		cursor: queryString("The `next_cursor` of the previous page."),
		limit: {
			schema: string().regex(/^[1-9][0-9]{0,3}$/).transform(Number).pipe(number$1().max(MAX_SCREENSHOT_PAGE)).optional(),
			description: `Entries per page, 1 to ${MAX_SCREENSHOT_PAGE} (default 200).`,
			invalid: {
				code: "bad_limit",
				message: () => `limit must be 1 to ${MAX_SCREENSHOT_PAGE}`
			}
		},
		status: {
			schema: string().transform((raw) => raw.split(",")).pipe(array(_enum(ENTRY_STATUSES))).optional(),
			description: `Only these statuses, comma separated: ${ENTRY_STATUSES.join(", ")}.`,
			invalid: {
				code: "bad_status",
				message: () => `status must be a comma-separated list of ${ENTRY_STATUSES.join(", ")}`
			}
		},
		changed_only: {
			schema: string().optional().transform((raw) => raw === "1" || raw === "true"),
			description: "`true` (or `1`) leaves unchanged screenshots out.",
			invalid: NEVER_INVALID
		},
		name: queryString("Only the screenshot with this name (a page of at most one entry)."),
		image_access: {
			schema: literal("authenticated").optional(),
			description: "Use authenticated PNG download links instead of signed URLs.",
			invalid: {
				code: "bad_request",
				message: () => "image_access must be authenticated"
			}
		},
		include_regions: {
			schema: string().transform((raw) => raw === "1" || raw === "true").optional(),
			description: "Load change regions for this page and cap the page at 50 entries. Exact-name reads also load regions.",
			invalid: NEVER_INVALID
		}
	},
	response: ScreenshotPageSchema,
	status: [200],
	errors: ["images_unavailable"]
};
const buildsImage = {
	id: "builds.image",
	method: "GET",
	path: "/v1/builds/{id}/images/{sha256}",
	summary: "Stream one original PNG from the build's published comparison.",
	access: "credential",
	permission: readBuilds,
	params: {
		id: buildId,
		sha256: {
			schema: Sha256Schema,
			description: "Expected SHA-256 of the image.",
			invalid: {
				code: "bad_image_url",
				message: () => "invalid image SHA-256"
			}
		}
	},
	query: {
		name: {
			schema: ScreenshotNameSchema,
			description: "Exact name of the screenshot in the build.",
			invalid: {
				code: "bad_image_url",
				message: () => "an exact screenshot name is required"
			}
		},
		layer: {
			schema: _enum([
				"head",
				"base",
				"mask",
				"thumb"
			]),
			description: "Screenshot layer to download.",
			invalid: {
				code: "bad_image_url",
				message: () => "invalid image layer"
			}
		}
	},
	response: _undefined(),
	responseContentType: "image/png",
	status: [200],
	errors: [
		"bad_image_url",
		"results_not_ready",
		"screenshot_not_found",
		"image_not_found"
	]
};
const buildsReview = {
	id: "builds.review",
	method: "POST",
	path: "/v1/builds/{id}/review",
	summary: "Approve, reject or clear (null) decisions in one batch. Supply if_review_revision to match and advance the build's review_revision (zero if absent), even when the verdict is unchanged. An empty batch requires if_review_revision and advances only the revision, preserving decision authors and timestamps.",
	access: "review",
	permission: { name: "reviews:decide" },
	params: { id: buildId },
	body: ReviewRequestSchema,
	jsonBodyLimit: 5242880,
	response: ReviewResultSchema,
	status: [200],
	errors: [
		"stale_decision",
		"stale_review",
		"not_reviewable",
		"superseded",
		"agent_reviews_off",
		"review_unavailable"
	]
};
const renderInvalid = (what) => ({
	code: "bad_render",
	message: () => what
});
const buildsRender = {
	id: "builds.render",
	method: "GET",
	path: "/v1/builds/{id}/render",
	summary: `One screenshot of a completed build drawn for an agent: cropped to \`rect\` and scaled to fit \`max_edge\` (at most ${RENDER_LIMITS.maxEdge} px), as a base64 PNG.`,
	access: "credential",
	permission: readBuilds,
	params: { id: buildId },
	query: {
		name: {
			schema: ScreenshotNameSchema,
			description: "The screenshot's name.",
			invalid: {
				code: "screenshot_not_found",
				message: (raw) => `no screenshot ${raw} in this build`
			}
		},
		view: {
			schema: _enum(RENDER_VIEWS).default("overlay"),
			description: `What to draw: ${RENDER_VIEWS.join(", ")} (default overlay).`,
			invalid: renderInvalid(`view must be one of ${RENDER_VIEWS.join(", ")}`)
		},
		rect: {
			schema: string().transform(parseRect).pipe(tuple([
				number$1(),
				number$1(),
				number$1(),
				number$1()
			])).optional(),
			description: "The crop, `x,y,w,h` in head pixels; the whole image when left out.",
			invalid: renderInvalid("rect must be x,y,w,h: four integers, w and h positive")
		},
		max_edge: {
			schema: string().regex(/^[1-9][0-9]{0,3}$/).transform(Number).pipe(number$1().max(RENDER_LIMITS.maxEdge)).optional(),
			description: `The output's long edge at most, 1 to ${RENDER_LIMITS.maxEdge} (default ${RENDER_LIMITS.defaultMaxEdge}).`,
			invalid: renderInvalid(`max_edge must be 1 to ${RENDER_LIMITS.maxEdge}`)
		}
	},
	response: RenderSchema,
	status: [200],
	errors: [
		"results_not_ready",
		"screenshot_not_found",
		"image_not_found",
		"render_failed"
	]
};
const sessionGet = {
	id: "session.get",
	method: "GET",
	path: "/v1/session",
	summary: "Who this credential is, for the UI: its organization and repository by name, and its scopes.",
	access: "credential",
	permission: readBuilds,
	response: SessionViewSchema,
	status: [200],
	errors: ["repository_not_found"]
};
const pullsList = {
	id: "pulls.list",
	method: "GET",
	path: "/v1/pulls",
	summary: "Pull requests with builds, most recently built first.",
	access: "credential",
	permission: readBuilds,
	response: array(PullViewSchema),
	status: [200],
	errors: []
};
const pullsSearch = {
	...pullsList,
	id: "pulls.search",
	path: "/v1/pulls/search",
	summary: "Search pull requests with builds by GitHub state, number, title or branch.",
	access: "session",
	permission: {
		...readBuilds,
		browserOnly: true,
		message: "Sign in to search pull requests."
	},
	query: {
		state: {
			schema: PullStateSchema.optional(),
			description: "Only pull requests in this GitHub state. Omit to show all states.",
			invalid: {
				code: "bad_request",
				message: () => "state must be open, merged or closed"
			}
		},
		q: queryString("Search for a pull request by number, title or branch.")
	},
	response: array(PullViewSchema),
	status: [200],
	errors: ["bad_request", "forbidden"]
};
const baselinesList = {
	id: "baselines.list",
	method: "GET",
	path: "/v1/baselines",
	summary: "Each suite's base branch: the build pull requests compare with, and its newest builds.",
	access: "credential",
	permission: readBuilds,
	response: array(BaselineViewSchema),
	status: [200],
	errors: []
};
const pullsGet = {
	id: "pulls.get",
	method: "GET",
	path: "/v1/pulls/{pr}",
	summary: "One pull request: the latest build of each suite and the review's progress.",
	access: "credential",
	permission: readBuilds,
	params: { pr: {
		schema: string().regex(/^[1-9][0-9]{0,9}$/).transform(Number),
		description: "The pull request's number.",
		invalid: {
			code: "pull_not_found",
			message: (raw) => `no pull request ${raw}`
		}
	} },
	response: PullViewSchema,
	status: [200],
	errors: ["pull_not_found"]
};
const suitesList = {
	id: "suites.list",
	method: "GET",
	path: "/v1/suites",
	summary: "Suites with full builds, their base branches, and the repository-wide agent review policy.",
	access: "credential",
	permission: readBuilds,
	response: RepositorySuitesSchema,
	status: [200],
	errors: []
};
const configureSuites = {
	name: "suites:configure",
	browserOnly: true,
	message: "Only the organization's owners and admins signed in from the browser can change these settings."
};
const settingsSession = { if_reviewer: SessionReviewRequestSchema.shape.if_reviewer.optional().describe("Require this signed-in user (user:<id>) before changing settings.") };
const repositoryAgentReviewsPut = {
	id: "suites.agentReviews.put",
	method: "PUT",
	path: "/v1/suites/agent-reviews",
	summary: "Turn agent reviews on or off across the repository as an owner or admin signed in from the browser. Applies to all suites.",
	access: "review",
	permission: configureSuites,
	body: RepositoryAgentReviewsUpdateSchema.extend(settingsSession),
	response: RepositoryAgentReviewsSchema,
	status: [200],
	errors: ["all_suites_confirmation_required", "session_changed"]
};
const repositoryAiSettingsGet = {
	id: "repository.aiSettings.get",
	method: "GET",
	path: "/v1/settings/ai-analysis",
	summary: "Read the repository’s AI analysis preview settings.",
	access: "review",
	permission: configureSuites,
	response: AiSettingsSchema,
	status: [200],
	errors: []
};
const repositoryAiSettingsPut = {
	...repositoryAiSettingsGet,
	id: "repository.aiSettings.put",
	method: "PUT",
	summary: "Opt this repository and its selected suites into the AI analysis preview.",
	body: AiSettingsUpdateSchema,
	errors: ["stale_ai_settings"]
};
const repositoryCheckSettingsGet = {
	id: "repository.checkSettings.get",
	method: "GET",
	path: "/v1/settings/checks",
	summary: "Read how the repository reports checks awaiting visual review.",
	access: "credential",
	permission: readBuilds,
	response: RepositoryCheckSettingsSchema,
	status: [200],
	errors: []
};
const repositoryCheckSettingsPut = {
	...repositoryCheckSettingsGet,
	id: "repository.checkSettings.put",
	method: "PUT",
	summary: "Set how new builds report checks awaiting visual review. Requires a browser owner or admin.",
	access: "review",
	permission: configureSuites,
	body: RepositoryCheckSettingsUpdateSchema.extend(settingsSession),
	errors: ["session_changed"]
};
const forkPreviewSettingsGet = {
	...repositoryCheckSettingsGet,
	id: "repository.forkPreviews.get",
	path: "/v1/settings/fork-previews",
	summary: "Whether this repository accepts preview uploads from fork pull requests.",
	response: ForkPreviewSettingsSchema
};
const forkPreviewSettingsPut = {
	...forkPreviewSettingsGet,
	id: "repository.forkPreviews.put",
	method: "PUT",
	summary: "Allow or stop preview uploads from fork pull requests. Requires a browser owner or admin.",
	access: "review",
	permission: configureSuites,
	body: ForkPreviewSettingsSchema.extend(settingsSession).strict(),
	errors: ["session_changed", "not_found"]
};
const suitesSettingsGet = {
	id: "suites.settings.get",
	method: "GET",
	path: "/v1/suites/{suite}/settings",
	summary: "A suite's saved comparison settings and the repository-wide agent review policy.",
	access: "credential",
	permission: readBuilds,
	params: { suite },
	response: SuiteSettingsViewSchema,
	status: [200],
	errors: []
};
const suitesSettingsPut = {
	id: "suites.settings.put",
	method: "PUT",
	path: "/v1/suites/{suite}/settings",
	summary: "Change a suite's comparison settings as an owner or admin signed in from the browser. New builds use them; existing builds keep their comparison settings.",
	access: "review",
	permission: configureSuites,
	params: { suite },
	body: SuiteSettingsPatchSchema.extend(settingsSession),
	response: SuiteSettingsSchema,
	status: [200],
	errors: ["session_changed"]
};
/** `/v1/orgs/{org}`: an organization the signed-in person isn't a member of is answered as if it didn't exist. */
const organizationParams = { org: {
	schema: SlugSchema,
	description: "The organization's slug.",
	invalid: {
		code: "organization_not_found",
		message: (raw) => `no organization ${raw}`
	}
} };
const membersManage = {
	name: "members:manage",
	fresh: true,
	membershipUnavailable: "management_unavailable"
};
const apiKeysManage = {
	name: "api-keys:manage",
	fresh: true,
	membershipUnavailable: "management_unavailable"
};
const billingManage = {
	name: "billing:manage",
	fresh: true,
	membershipUnavailable: "billing_unavailable"
};
const orgsBilling = {
	id: "orgs.billing",
	method: "GET",
	path: "/v1/orgs/{org}/billing",
	summary: "An organization's billing: this month's screenshots against the free allowance, paid credits left, the packs for sale, and the latest purchases and grants.",
	access: "session",
	permission: null,
	params: organizationParams,
	response: BillingSummarySchema,
	status: [200],
	errors: ["organization_not_found"]
};
const orgsBillingCheckoutAttempt = {
	id: "orgs.billing.checkoutAttempt",
	method: "POST",
	path: "/v1/orgs/{org}/billing/checkout-attempt",
	summary: "Start or retry one Checkout attempt for a credit pack: a Stripe Checkout page to send the browser to. The credits arrive with Stripe's webhook once the payment succeeds. Owners and admins only.",
	access: "session",
	permission: billingManage,
	params: organizationParams,
	body: CheckoutAttemptRequestSchema,
	response: RedirectSchema,
	status: [200],
	errors: [
		"organization_not_found",
		"forbidden",
		"unknown_pack",
		"checkout_attempt_expired",
		"checkout_attempt_changed",
		"checkout_attempt_pending",
		"checkout_outcome_unknown",
		"billing_unavailable"
	]
};
const orgsBillingPortal = {
	id: "orgs.billing.portal",
	method: "POST",
	path: "/v1/orgs/{org}/billing/portal",
	summary: "Open the Stripe customer portal (receipts and saved cards) for an organization that has bought credits. Owners and admins only.",
	access: "session",
	permission: billingManage,
	params: organizationParams,
	response: RedirectSchema,
	status: [200],
	errors: [
		"organization_not_found",
		"forbidden",
		"no_billing_customer",
		"billing_unavailable"
	]
};
const organizationManagementErrors = [
	"organization_not_found",
	"organization_suspended",
	"forbidden",
	"management_unavailable"
];
const orgsMembers = {
	id: "orgs.members",
	method: "GET",
	path: "/v1/orgs/{org}/members",
	summary: "List an organization's managed members and outstanding invitations. Owners and admins only.",
	access: "session",
	permission: membersManage,
	params: organizationParams,
	response: OrganizationMembersSchema,
	status: [200],
	errors: organizationManagementErrors
};
const orgsMembersChange = {
	id: "orgs.members.change",
	method: "POST",
	path: "/v1/orgs/{org}/members",
	summary: "Manage an organization's invitations, member roles, and access. Owners and admins only.",
	access: "session",
	permission: membersManage,
	params: organizationParams,
	body: MembershipChangeSchema,
	response: ManagementResultSchema,
	status: [200],
	errors: [
		...organizationManagementErrors,
		"not_found",
		"membership_conflict"
	]
};
const orgsApiKeys = {
	id: "orgs.api-keys",
	method: "GET",
	path: "/v1/orgs/{org}/api-keys",
	summary: "List active repository API keys without secrets. Owners and admins only.",
	access: "session",
	permission: apiKeysManage,
	params: organizationParams,
	response: ApiKeysSchema,
	status: [200],
	errors: organizationManagementErrors
};
const orgsApiKeysCreate = {
	id: "orgs.api-keys.create",
	method: "POST",
	path: "/v1/orgs/{org}/api-keys",
	summary: "Create a repository API key and return its secret once. Owners and admins only.",
	access: "session",
	permission: apiKeysManage,
	params: organizationParams,
	body: CreateApiKeySchema,
	response: CreatedApiKeySchema,
	status: [201],
	errors: [
		...organizationManagementErrors,
		"repository_not_found",
		"repository_disabled"
	]
};
const orgsApiKeysRevoke = {
	id: "orgs.api-keys.revoke",
	method: "DELETE",
	path: "/v1/orgs/{org}/api-keys/{key}",
	summary: "Revoke a repository API key. Owners and admins only.",
	access: "session",
	permission: apiKeysManage,
	params: {
		...organizationParams,
		key: {
			schema: string().regex(/^tok[a-z0-9]+$/),
			description: "API key identifier.",
			invalid: {
				code: "not_found",
				message: () => "No such API key."
			}
		}
	},
	response: ManagementResultSchema,
	status: [200],
	errors: [...organizationManagementErrors, "not_found"]
};
const orgsSsoPortal = {
	id: "orgs.sso.portal",
	method: "POST",
	path: "/v1/orgs/{org}/sso/portal",
	summary: "Open WorkOS SSO setup for a linked Enterprise organization. Owners and admins only.",
	access: "session",
	permission: {
		name: "sso:configure",
		fresh: true,
		membershipUnavailable: "sso_unavailable"
	},
	params: organizationParams,
	response: RedirectSchema,
	status: [200],
	errors: [
		"organization_not_found",
		"forbidden",
		"sso_unavailable"
	]
};
const orgsBillingAutoTopUp = {
	id: "orgs.billing.auto-top-up",
	method: "POST",
	path: "/v1/orgs/{org}/billing/auto-top-up",
	summary: "Set up a Stripe card, activate automatic top-up, or turn it off. Owners and admins only.",
	access: "session",
	permission: billingManage,
	params: organizationParams,
	body: AutoTopUpRequestSchema,
	response: AutoTopUpResponseSchema,
	status: [200],
	errors: [
		"organization_not_found",
		"forbidden",
		"no_billing_customer",
		"billing_unavailable",
		"bad_request",
		"top_up_enabled",
		"top_up_setup_changed"
	]
};
/** The inbox's position: the last pull request of the previous page. */
const INBOX_CURSOR_PATTERN = /^(\d{1,15}):([\w-]{1,64}):([1-9]\d{0,9})$/;
const orgsSummary = {
	id: "orgs.summary",
	method: "GET",
	path: "/v1/orgs/{org}/summary",
	summary: "An organization at a glance: repositories, builds, screenshots and changes this month and all time, the free allowance, the paid credit balance, pull requests awaiting review, and the last 31 days of screenshots and builds.",
	access: "session",
	permission: readBuilds,
	params: organizationParams,
	query: { usage_only: {
		schema: literal("true").optional(),
		description: "Return usage and credits without waiting on repository activity. The response marks live activity fields as unavailable with usage_only.",
		invalid: {
			code: "bad_request",
			message: () => "usage_only must be true"
		}
	} },
	response: OrgSummarySchema,
	status: [200],
	errors: [
		"bad_request",
		"organization_not_found",
		"wrong_object"
	]
};
const orgsPulls = {
	id: "orgs.pulls",
	method: "GET",
	path: "/v1/orgs/{org}/pulls",
	summary: "The organization's inbox: recent pull requests across its repositories, newest build first by default.",
	access: "session",
	permission: readBuilds,
	params: organizationParams,
	query: {
		awaiting: {
			schema: _enum(["true", "false"]).optional().transform((value) => value === "true"),
			description: "`true`: only pull requests whose latest build of some suite awaits review.",
			invalid: {
				code: "bad_request",
				message: () => "awaiting is true or false"
			}
		},
		accepted: {
			schema: _enum(["true", "false"]).optional().transform((value) => value === "true"),
			description: "`true`: only accepted pull requests, whose latest builds are all accepted or passed, at least one accepted.",
			invalid: {
				code: "bad_request",
				message: () => "accepted is true or false"
			}
		},
		completed: {
			schema: _enum(["true", "false"]).optional().transform((value) => value === "true"),
			description: "`true`: only fully decided reviews from the last 30 days, newest decision first. Use the same filters on every page.",
			invalid: {
				code: "bad_request",
				message: () => "completed is true or false"
			}
		},
		repo: {
			schema: SlugSchema.optional(),
			description: "Limit the list to a listed, enabled repository by its slug within this organization.",
			invalid: {
				code: "bad_request",
				message: () => "repo must be a repository slug"
			}
		},
		cursor: {
			schema: string().regex(INBOX_CURSOR_PATTERN).optional(),
			description: "`next_cursor` from the previous page.",
			invalid: {
				code: "bad_request",
				message: () => "not a cursor this endpoint gave out"
			}
		},
		limit: lenientInteger("Pull requests per page, 1 to 50 (default 20).", (n) => n >= 1 && n <= 50)
	},
	response: OrgPullPageSchema,
	status: [200],
	errors: ["organization_not_found", "wrong_object"]
};
/** The same endpoint under `/v1/repos/{org}/{repo}`, which a person's session can call. */
function inRepository(endpoint, id) {
	return {
		...endpoint,
		id,
		path: `/v1/repos/{org}/{repo}${endpoint.path.slice(3)}`,
		params: {
			...repositoryParams,
			...endpoint.params
		}
	};
}
const annotations = {
	path: "/v1/repos/{org}/{repo}/builds/{id}/annotations",
	access: "session",
	params: {
		...repositoryParams,
		id: buildId
	},
	query: { name: {
		schema: ScreenshotNameSchema,
		description: "The screenshot in this build.",
		invalid: {
			code: "bad_request",
			message: () => "A valid screenshot name is required."
		}
	} },
	response: AnnotationsSchema,
	status: [200],
	errors: [
		"repository_disabled",
		"wrong_object",
		"forbidden"
	]
};
const annotationUpdate = {
	...annotations,
	permission: {
		name: "comments:write",
		browserOnly: true,
		message: "Sign in as a reviewer to comment."
	},
	method: "POST",
	errors: [
		...annotations.errors,
		"screenshot_not_found",
		"not_found",
		"annotation_conflict"
	]
};
const signInOrganizations = {
	id: "auth.signInOrganizations",
	method: "GET",
	path: "/v1/auth/login/organization",
	summary: "List organizations offered for the current sign-in attempt.",
	access: "public",
	query: { attempt: queryString("The attempt named in the browser's organization picker URL.") },
	response: SignInOrganizationsSchema,
	status: [200],
	errors: [
		"login_expired",
		"sign_in_unavailable",
		"cross_origin"
	]
};
const endpoints = {
	"repos.builds.summary": {
		id: "repos.builds.summary",
		method: "GET",
		path: "/v1/repos/{org}/{repo}/builds/{id}/summary",
		access: "credential",
		permission: readBuilds,
		params: {
			...repositoryParams,
			id: buildId
		},
		summary: "Unsigned screenshot summaries in name order. Review includes changes, decisions, and region counts when available. Comparison includes unchanged rows and omits review details.",
		query: { view: {
			schema: _enum(["review", "comparison"]).default("review"),
			description: "review (default) or comparison. Decision is always null for comparison.",
			invalid: {
				code: "bad_request",
				message: () => "view must be review or comparison"
			}
		} },
		response: BuildSummarySchema,
		status: [200],
		errors: ["results_not_ready", "build_not_found"]
	},
	"repos.annotations.summary": {
		id: "repos.annotations.summary",
		method: "GET",
		path: `${annotations.path}/summary`,
		access: annotations.access,
		permission: readComments,
		params: annotations.params,
		summary: "Open and total thread counts by screenshot, with the thread id for single discussions. Signed-in repository members only.",
		response: AnnotationSummariesSchema,
		status: annotations.status,
		errors: [...annotations.errors, "build_not_found"]
	},
	"repos.annotations.list": {
		...annotations,
		id: "repos.annotations.list",
		permission: readComments,
		method: "GET",
		summary: "Discussion threads on one screenshot. Signed-in repository members only."
	},
	"repos.annotations.update": {
		...annotationUpdate,
		id: "repos.annotations.update",
		summary: "Pin a comment, reply, resolve or reopen a thread. Reuse the comment id when retrying.",
		body: AnnotationActionSchema
	},
	"repos.annotations.session-update": {
		...annotationUpdate,
		id: "repos.annotations.session-update",
		path: "/v1/repos/{org}/{repo}/builds/{id}/session/annotations",
		summary: "Save a browser comment only if the signed-in user matches if_reviewer. A new thread may omit its location.",
		body: SessionAnnotationActionSchema,
		errors: [
			...annotationUpdate.errors,
			"session_changed",
			"annotation_unavailable"
		]
	},
	"health.get": {
		id: "health.get",
		method: "GET",
		path: "/v1/health",
		summary: "Liveness check.",
		access: "public",
		response: HealthSchema,
		status: [200],
		errors: []
	},
	"builds.create": {
		id: "builds.create",
		method: "POST",
		path: "/v1/builds",
		summary: "Create a build, or join the build its nonce already names.",
		access: "upload",
		body: CreateBuildSchema,
		response: BuildSchema,
		status: [201],
		errors: [
			"nonce_conflict",
			"pr_mismatch",
			"ref_mismatch",
			"credits_exhausted",
			"organization_suspended",
			"intake_paused",
			"too_many_pending_builds",
			"registration_unavailable",
			"invalid"
		]
	},
	"builds.forkPreview.authorize": {
		id: "builds.forkPreview.authorize",
		method: "POST",
		path: "/v1/builds/fork-previews",
		summary: "Request a short-lived credential for a fork PR preview in an active GitHub Actions run.",
		access: "public",
		body: ForkPreviewRequestSchema,
		jsonBodyLimit: 2048,
		response: ForkPreviewReceiptSchema,
		status: [200],
		errors: [
			"fork_previews_off",
			"fork_proof_pending",
			"forbidden",
			"github_unavailable",
			"request_rate_limited"
		]
	},
	"builds.list": buildsList,
	"builds.get": buildsGet,
	"builds.results": buildsResults,
	"builds.tests": buildsTests,
	"builds.screenshots": buildsScreenshots,
	"builds.image": buildsImage,
	"images.preload": {
		...buildsImage,
		id: "images.preload",
		path: "/v1/preload/{org}/{repo}/builds/{id}/images/{sha256}",
		summary: "Read a published PNG without refreshing or clearing the browser session.",
		params: {
			...repositoryParams,
			...buildsImage.params
		}
	},
	"builds.review": buildsReview,
	"builds.review-if-current": {
		...buildsReview,
		id: "builds.review-if-current",
		path: "/v1/builds/{id}/review-if-current",
		summary: "Save decisions only if both the review revision and the decision snapshot from the screenshot page still match. Use both values returned by the write for the next batch.",
		body: SnapshotReviewRequestSchema,
		response: SessionReviewResultSchema
	},
	"session.get": sessionGet,
	"pulls.list": pullsList,
	"pulls.search": pullsSearch,
	"pulls.get": pullsGet,
	"repos.builds.list": inRepository(buildsList, "repos.builds.list"),
	"repos.builds.get": inRepository(buildsGet, "repos.builds.get"),
	"repos.builds.results": inRepository(buildsResults, "repos.builds.results"),
	"repos.builds.tests": inRepository(buildsTests, "repos.builds.tests"),
	"repos.builds.screenshots": inRepository(buildsScreenshots, "repos.builds.screenshots"),
	"repos.builds.image": inRepository(buildsImage, "repos.builds.image"),
	"repos.builds.review-catalog": {
		...inRepository(buildsScreenshots, "repos.builds.review-catalog"),
		path: "/v1/repos/{org}/{repo}/builds/{id}/review-catalog",
		summary: "Review metadata and a separate decision snapshot for one page, without signed image URLs.",
		response: ReviewCatalogPageSchema,
		errors: ["results_not_ready"]
	},
	"repos.builds.review-decisions": {
		...inRepository(buildsScreenshots, "repos.builds.review-decisions"),
		path: "/v1/repos/{org}/{repo}/builds/{id}/review-decisions",
		summary: "Refresh current decisions for a page of a previously loaded review catalog.",
		response: ReviewDecisionPageSchema,
		errors: ["results_not_ready"]
	},
	"repos.builds.image-urls": {
		id: "repos.builds.image-urls",
		method: "POST",
		path: "/v1/repos/{org}/{repo}/builds/{id}/image-urls",
		summary: "Renew signed image URLs for a visible window of screenshot names. Returns each requested name once.",
		access: "credential",
		permission: readBuilds,
		params: {
			...repositoryParams,
			id: buildId
		},
		body: ImageRenewalRequestSchema,
		response: ImageRenewalSchema,
		status: [200],
		errors: [
			"results_not_ready",
			"screenshot_not_found",
			"images_unavailable"
		]
	},
	"repos.builds.image-links": {
		id: "repos.builds.image-links",
		method: "POST",
		path: "/v1/repos/{org}/{repo}/builds/{id}/image-links",
		summary: "Authenticated image links for a visible window of screenshots.",
		access: "credential",
		permission: readBuilds,
		params: {
			...repositoryParams,
			id: buildId
		},
		body: ImageLinksRequestSchema,
		response: ImageLinksSchema,
		status: [200],
		errors: ["results_not_ready", "screenshot_not_found"]
	},
	"repos.builds.review": inRepository(buildsReview, "repos.builds.review"),
	"repos.builds.session-review": {
		...inRepository(buildsReview, "repos.builds.session-review"),
		path: "/v1/repos/{org}/{repo}/builds/{id}/session/review",
		summary: "Save a browser review only if the signed-in user matches if_reviewer (user:<id>) and both if_review_revision and if_decision_snapshot are current. An empty batch advances only the revision. Use the returned revision and snapshot for the next batch.",
		access: "session",
		permission: {
			name: "reviews:decide",
			browserOnly: true
		},
		body: SessionReviewRequestSchema,
		response: SessionReviewResultSchema,
		errors: [
			...buildsReview.errors,
			"session_changed",
			"repository_not_found",
			"repository_disabled",
			"auth_unavailable",
			"wrong_object"
		]
	},
	"repos.builds.github.replay": {
		id: "repos.builds.github.replay",
		method: "POST",
		path: "/v1/repos/{org}/{repo}/builds/{id}/github/replay",
		summary: "Queue parked GitHub updates for a build as an owner or admin signed in from the browser.",
		access: "session",
		permission: {
			name: "github:replay",
			browserOnly: true
		},
		params: {
			...repositoryParams,
			id: buildId
		},
		response: object({ queued: boolean() }),
		status: [200],
		errors: [
			"build_not_found",
			"wrong_object",
			"repository_disabled",
			"auth_unavailable",
			"github_unavailable"
		]
	},
	"builds.render": buildsRender,
	"repos.builds.render": inRepository(buildsRender, "repos.builds.render"),
	"repos.builds.render-comparison": {
		id: "repos.builds.render-comparison",
		method: "GET",
		path: "/v1/repos/{org}/{repo}/builds/{id}/render-comparison",
		summary: "Render the available before, after and mask images of one screenshot. Missing layers are reported separately.",
		access: "credential",
		permission: readBuilds,
		params: {
			...repositoryParams,
			id: buildId
		},
		query: {
			name: buildsRender.query.name,
			originals: {
				schema: string().optional().transform((raw) => raw === "true"),
				description: "Prefer originals when the PNGs fit the comparison response budget.",
				invalid: NEVER_INVALID
			}
		},
		response: RenderComparisonSchema,
		status: [200],
		errors: [
			"results_not_ready",
			"screenshot_not_found",
			"image_not_found",
			"render_failed"
		]
	},
	"repos.session.get": inRepository(sessionGet, "repos.session.get"),
	"repos.pulls.list": inRepository(pullsList, "repos.pulls.list"),
	"repos.pulls.search": inRepository(pullsSearch, "repos.pulls.search"),
	"repos.pulls.get": inRepository(pullsGet, "repos.pulls.get"),
	"baselines.list": baselinesList,
	"repos.baselines.list": inRepository(baselinesList, "repos.baselines.list"),
	"shards.register": {
		id: "shards.register",
		method: "POST",
		path: "/v1/builds/{id}/shards/{shard}",
		summary: "Register a shard's screenshots; the response lists the images still to upload.",
		access: "upload",
		params: {
			id: buildId,
			shard
		},
		body: RegisterShardSchema,
		jsonBodyLimit: LIMITS.maxRegistrationBytes,
		response: RegisterResultSchema,
		status: [200],
		errors: [
			"build_not_found",
			"build_closed",
			"shard_finalized",
			"shard_inherited",
			"too_many_screenshots",
			"nonce_conflict",
			"manifest_budget_exceeded",
			"credits_exhausted",
			"registration_unavailable",
			"pr_mismatch",
			"ref_mismatch"
		]
	},
	"packs.upload": {
		id: "packs.upload",
		method: "PUT",
		path: "/v1/builds/{id}/packs",
		summary: "Upload a length-prefixed JSON manifest and its PNGs. Each PNG is verified by SHA-256 and stored separately.",
		access: "upload",
		params: { id: buildId },
		upload: {
			contentType: "application/octet-stream",
			headers: { "x-pack-length": {
				schema: string(),
				description: "Exact pack size in bytes.",
				invalid: {
					code: "length_required",
					message: () => "send the exact X-Pack-Length"
				}
			} }
		},
		response: UploadPackResultSchema,
		status: [201, 200],
		errors: [
			"length_required",
			"build_closed",
			"bad_pack",
			"build_upload_budget_exceeded",
			"registration_required",
			"pr_mismatch",
			"ref_mismatch"
		]
	},
	"shards.finalize": {
		id: "shards.finalize",
		method: "POST",
		path: "/v1/builds/{id}/shards/{shard}/finalize",
		summary: "Close a shard; when the last one closes, the build completes.",
		access: "upload",
		params: {
			id: buildId,
			shard
		},
		response: FinalizeResultSchema,
		status: [200],
		errors: [
			"build_closed",
			"shard_finalized",
			"shard_not_registered",
			"images_missing",
			"nonce_conflict",
			"pr_mismatch",
			"ref_mismatch"
		]
	},
	"auth.signInOptions": {
		id: "auth.signInOptions",
		method: "GET",
		path: "/v1/auth/login/options",
		access: "public",
		summary: "Check whether native GitHub sign-in is offered alongside the default sign-in methods.",
		response: SignInOptionsSchema,
		status: [200],
		errors: []
	},
	"auth.signInOrganizations": signInOrganizations,
	"auth.signInTestOrganizations": {
		...signInOrganizations,
		id: "auth.signInTestOrganizations",
		path: "/v1/auth/login-test/organization",
		summary: "List organizations for a sign-in started on the former test page.",
		errors: [
			"login_expired",
			"not_found",
			"sign_in_unavailable",
			"cross_origin"
		]
	},
	"auth.logout": {
		id: "auth.logout",
		method: "POST",
		path: "/v1/auth/logout",
		summary: "Sign out: end the session at WorkOS and clear the session cookie.",
		access: "public",
		response: LogoutResultSchema,
		status: [200],
		errors: ["cross_origin", "session_changed"]
	},
	"me.get": {
		id: "me.get",
		method: "GET",
		path: "/v1/me",
		summary: "The signed-in person, their organizations, roles and permissions, and each one's repositories.",
		access: "session",
		response: MeSchema,
		status: [200],
		errors: ["sign_in_unavailable"]
	},
	"stripe.webhook": {
		id: "stripe.webhook",
		method: "POST",
		path: "/v1/stripe/webhook",
		summary: "Stripe's webhook events. Signed with Stripe-Signature (HMAC-SHA256 of the timestamp and the raw body); applied once per event id.",
		access: "public",
		body: StripeEventSchema,
		jsonBodyLimit: LIMITS.maxStripeWebhookBytes,
		response: StripeReceiptSchema,
		status: [200],
		errors: [
			"bad_stripe_signature",
			"webhook_too_large",
			"billing_unavailable",
			"payment_not_recorded"
		]
	},
	"github.webhooks": {
		id: "github.webhooks",
		method: "POST",
		path: "/v1/github/webhooks",
		summary: "GitHub's webhook deliveries. Signed with X-Hub-Signature-256 (HMAC-SHA256 of the raw body); queued under X-GitHub-Delivery and acknowledged at once.",
		access: "public",
		body: WebhookPayloadSchema,
		jsonBodyLimit: LIMITS.maxGithubWebhookBytes,
		response: WebhookReceiptSchema,
		status: [202],
		errors: [
			"bad_webhook_signature",
			"webhook_too_large",
			"github_unavailable"
		]
	},
	"github.installations.get": {
		id: "github.installations.get",
		method: "GET",
		path: "/v1/github/installations/{installation}",
		summary: "A GitHub App installation the signed-in person installed or owns: its account, repositories, and the organizations it can be linked to.",
		access: "session",
		params: { installation },
		response: InstallationViewSchema,
		status: [200],
		errors: [
			"github_identity_required",
			"installation_not_found",
			"installation_not_yours",
			"github_unavailable",
			"session_changed"
		]
	},
	"github.installations.link": {
		id: "github.installations.link",
		method: "POST",
		path: "/v1/github/installations/{installation}/link",
		summary: "Link an installation to one of the person's organizations (or a new one), enrol its repositories, and claim the free allowance if this account, installation and organization never have.",
		access: "session",
		params: { installation },
		body: LinkInstallationSchema,
		response: LinkResultSchema,
		status: [200],
		errors: [
			"github_identity_required",
			"installation_not_found",
			"installation_not_yours",
			"installation_inactive",
			"installation_linked",
			"workos_signup_pending",
			"github_unavailable",
			"auth_unavailable",
			"intake_paused",
			"forbidden",
			"organization_not_found",
			"org_slug_taken"
		]
	},
	"orgs.summary": orgsSummary,
	"orgs.setup": {
		id: "orgs.setup",
		method: "GET",
		path: "/v1/orgs/{org}/setup",
		summary: "Enabled repositories visible to this person and when they last sent a build.",
		access: "session",
		permission: readBuilds,
		params: organizationParams,
		response: RepositorySetupSchema,
		status: [200],
		errors: ["organization_not_found"]
	},
	"orgs.pulls": orgsPulls,
	"orgs.billing": orgsBilling,
	"orgs.billing.checkoutAttempt": orgsBillingCheckoutAttempt,
	"orgs.billing.portal": orgsBillingPortal,
	"orgs.members": orgsMembers,
	"orgs.members.change": orgsMembersChange,
	"orgs.api-keys": orgsApiKeys,
	"orgs.api-keys.create": orgsApiKeysCreate,
	"orgs.api-keys.revoke": orgsApiKeysRevoke,
	"orgs.sso.portal": orgsSsoPortal,
	"orgs.billing.auto-top-up": orgsBillingAutoTopUp,
	"suites.list": suitesList,
	"repos.suites.list": inRepository(suitesList, "repos.suites.list"),
	"suites.agentReviews.put": repositoryAgentReviewsPut,
	"repos.suites.agentReviews.put": inRepository(repositoryAgentReviewsPut, "repos.suites.agentReviews.put"),
	"repos.repository.aiSettings.get": inRepository(repositoryAiSettingsGet, "repos.repository.aiSettings.get"),
	"repos.repository.aiSettings.put": inRepository(repositoryAiSettingsPut, "repos.repository.aiSettings.put"),
	"repository.checkSettings.get": repositoryCheckSettingsGet,
	"repos.repository.checkSettings.get": inRepository(repositoryCheckSettingsGet, "repos.repository.checkSettings.get"),
	"repository.checkSettings.put": repositoryCheckSettingsPut,
	"repos.repository.checkSettings.put": inRepository(repositoryCheckSettingsPut, "repos.repository.checkSettings.put"),
	"repository.forkPreviews.get": forkPreviewSettingsGet,
	"repos.repository.forkPreviews.get": inRepository(forkPreviewSettingsGet, "repos.repository.forkPreviews.get"),
	"repository.forkPreviews.put": forkPreviewSettingsPut,
	"repos.repository.forkPreviews.put": inRepository(forkPreviewSettingsPut, "repos.repository.forkPreviews.put"),
	"suites.settings.get": suitesSettingsGet,
	"repos.suites.settings.get": inRepository(suitesSettingsGet, "repos.suites.settings.get"),
	"suites.settings.put": suitesSettingsPut,
	"repos.suites.settings.put": inRepository(suitesSettingsPut, "repos.suites.settings.put"),
	"dev.repositories.create": {
		id: "dev.repositories.create",
		method: "POST",
		path: "/v1/dev/repositories",
		summary: "Create (or reuse) an organization and repository, and issue a new API token for it.",
		access: "public",
		body: DevRepositorySchema,
		response: DevRepositoryCreatedSchema,
		status: [201],
		errors: [],
		dev: true
	},
	"dev.repository.agentReviews.put": {
		id: "dev.repository.agentReviews.put",
		method: "PUT",
		path: "/v1/dev/settings/agent-reviews",
		summary: "Change the repository agent review policy in local development with an API token.",
		access: "review",
		body: RepositoryAgentReviewsUpdateSchema,
		response: RepositoryAgentReviewsSchema,
		status: [200],
		errors: ["all_suites_confirmation_required"],
		dev: true
	},
	"dev.suites.settings.put": {
		id: "dev.suites.settings.put",
		method: "PUT",
		path: "/v1/dev/suites/{suite}/settings",
		summary: "Change a suite's comparison settings for a local repository with an API token.",
		access: "review",
		params: { suite },
		body: SuiteSettingsPatchSchema,
		response: SuiteSettingsSchema,
		status: [200],
		errors: [],
		dev: true
	},
	"dev.builds.expire": {
		id: "dev.builds.expire",
		method: "POST",
		path: "/v1/dev/builds/{id}/expire",
		summary: "Expire a pending build now, as the finalize deadline would.",
		access: "upload",
		params: { id: buildId },
		response: BuildSchema,
		status: [200],
		errors: ["build_closed"],
		dev: true
	},
	"dev.usage.put": {
		id: "dev.usage.put",
		method: "PUT",
		path: "/v1/dev/usage",
		summary: "Record days of usage for the token's repository before today, as if it had built on them, so the overview has a history.",
		access: "upload",
		body: DevUsageSchema,
		response: object({ days: number$1().int().nonnegative() }),
		status: [200],
		errors: [],
		dev: true
	},
	"dev.github.log": {
		id: "dev.github.log",
		method: "GET",
		path: "/v1/dev/github/log",
		summary: "Every call the recording fake GitHub received, per repository (GITHUB_MODE=fake).",
		access: "public",
		response: GitHubLogSchema,
		status: [200],
		errors: [],
		dev: true
	},
	"dev.reset": {
		id: "dev.reset",
		method: "POST",
		path: "/v1/dev/reset",
		summary: "Delete every organization, repository, build and stored object.",
		access: "public",
		response: DevResetResultSchema,
		status: [200],
		errors: [],
		dev: true
	}
};
forkPreviewSettingsPut.body, repositoryAgentReviewsPut.body, repositoryCheckSettingsPut.body, suitesSettingsPut.body;
// ../../packages/shared/src/api/request.ts
function buildEndpointRequest(endpoint, input) {
	const { params, query, body, headers } = input ?? {};
	const search = new URLSearchParams();
	for (const [name, value] of Object.entries(query ?? {})) if (value !== void 0) search.set(name, String(value));
	const path = endpointPath(endpoint, params) + (search.size ? `?${search}` : "");
	const { method } = endpoint;
	if (endpoint.upload) return {
		path,
		init: {
			method,
			headers: {
				...headers,
				"content-type": endpoint.upload.contentType
			},
			body
		}
	};
	if (endpoint.body && body !== void 0) return {
		path,
		init: {
			method,
			headers: { "content-type": "application/json" },
			body: JSON.stringify(body)
		}
	};
	return {
		path,
		init: { method }
	};
}
// ../../packages/shared/src/api/throttling.ts
function httpDate(value, now) {
	let canonical = value;
	const old = /^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), (\d{2})-([A-Z][a-z]{2})-(\d{2}) (\d{2}:\d{2}:\d{2} GMT)$/.exec(value);
	if (old) {
		const [, , day, month, shortYear, time] = old;
		const cutoff = new Date(now);
		cutoff.setUTCFullYear(cutoff.getUTCFullYear() + 50);
		const year = cutoff.getUTCFullYear() - (cutoff.getUTCFullYear() - Number(shortYear)) % 100;
		const date = (y) => `${value.slice(0, 3)}, ${day} ${month} ${y} ${time}`;
		canonical = date(year);
		if (Date.parse(canonical) > cutoff.getTime()) canonical = date(year - 100);
	} else canonical = value.replace(/^(\w{3}) (\w{3}) ([ \d]\d) (\d{2}:\d{2}:\d{2}) (\d{4})$/, (_all, weekday, month, day, time, year) => `${weekday}, ${day.trim().padStart(2, "0")} ${month} ${year} ${time} GMT`);
	const date = new Date(canonical);
	return date.toUTCString() === canonical ? date.getTime() : NaN;
}
/** HTTP Retry-After is delay-seconds or an HTTP date (RFC 9110 §10.2.3). */
function retryAfterMs(value, now = Date.now) {
	if (value === null) return void 0;
	if (/^\d+$/.test(value)) {
		const delay = Number(value) * 1e3;
		return Number.isSafeInteger(delay) ? delay : 1e400;
	}
	const current = now();
	const at = httpDate(value, current);
	return Number.isFinite(at) ? Math.max(0, at - current) : void 0;
}
/** A 429 can come from the service or from an edge that answers with HTML or an empty body. */
function describeThrottle(headers, now = Date.now) {
	const delay = retryAfterMs(headers.get("retry-after"), now);
	const retryAfterSeconds = delay === void 0 || !Number.isFinite(delay) ? void 0 : Math.ceil(delay / 1e3);
	const requestId = headers.get("x-request-id") ?? void 0;
	const rayId = headers.get("cf-ray") ?? void 0;
	return {
		code: "request_rate_limited",
		message: `Too many requests. ${retryAfterSeconds === void 0 ? "Wait before retrying." : `Retry after ${retryAfterSeconds}s.`}${!requestId && rayId ? ` (Cloudflare Ray ID ${rayId})` : ""}`,
		requestId,
		rayId,
		retryAfterSeconds
	};
}
/** Four big-endian bytes for the JSON length, bounded UTF-8 JSON, then PNGs in manifest order. */
function encodePackManifest(images) {
	const manifest = new TextEncoder().encode(JSON.stringify({
		version: 2,
		images: images.map(({ length, sha256 }) => ({
			length,
			sha256
		}))
	}));
	const prefix = /* @__PURE__ */ new Uint8Array(4);
	new DataView(prefix.buffer).setUint32(0, manifest.length);
	return concat([prefix, manifest]);
}
const SIGNATURE = [
	137,
	80,
	78,
	71,
	13,
	10,
	26,
	10
];
/**
* Read and check a PNG's IHDR header from its first 33 bytes.
*
* This is the only parsing the upload path does: enough to reject anything that is not a PNG
* the diff engine will accept, before any of it is stored.
*/
function readPngHeader(bytes) {
	if (bytes.length < 33) return {
		ok: false,
		error: "too short to be a PNG"
	};
	for (const [i, byte] of SIGNATURE.entries()) if (bytes[i] !== byte) return {
		ok: false,
		error: "not a PNG"
	};
	const view = new DataView(bytes.buffer, bytes.byteOffset, 33);
	const chunkType = new TextDecoder("latin1").decode(bytes.subarray(12, 16));
	if (view.getUint32(8) !== 13 || chunkType !== "IHDR") return {
		ok: false,
		error: "missing IHDR"
	};
	const header = {
		width: view.getUint32(16),
		height: view.getUint32(20),
		bitDepth: view.getUint8(24),
		colorType: view.getUint8(25),
		interlaced: view.getUint8(28) !== 0
	};
	const problem = headerProblem(header);
	return problem === null ? {
		ok: true,
		header
	} : {
		ok: false,
		error: problem
	};
}
function headerProblem({ width, height, interlaced }) {
	if (width === 0 || height === 0) return "empty image";
	if (width > LIMITS.maxWidth) return `${width} px wide, over the ${LIMITS.maxWidth} px limit`;
	if (height > LIMITS.maxHeight) return `${height} px tall, over the ${LIMITS.maxHeight} px limit`;
	if (width * height > LIMITS.maxPixels) return `${width}x${height} is over the ${LIMITS.maxPixels} pixel limit`;
	if (interlaced) return "interlaced PNGs are not supported";
	return null;
}
Array.from({ length: 256 }, (_, n) => {
	let c = n;
	for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ c >>> 1 : c >>> 1;
	return c >>> 0;
});
// ../../packages/shared/src/sidecar.ts
/** What a capture records about one screenshot besides its pixels. */
const SidecarEntrySchema = object({
	/** Rectangles the comparison ignores, in image pixels. */
	ignore: array(RectSchema).max(LIMITS.ignoreRectsPerScreenshot).default([]),
	/** Capture metadata: browser and version, viewport, device scale factor, OS. */
	meta: ScreenshotEntrySchema.shape.meta,
	/** Two captures of the same page differed. */
	unstable: boolean().optional()
});
/**
* The file beside each screenshot: `<file>.png` is described by `<file>.png.visualtests.json` in
* the same directory. `visualtests upload` pairs the two and never uploads the JSON; when a
* directory has any, it uploads only the PNGs that have one, under the name the sidecar gives.
*/
const SIDECAR_SUFFIX = ".visualtests.json";
/** The Playwright test that wrote a screenshot. Kept out of what is uploaded. */
const SidecarTestSchema = object({
	/** Playwright's `testId`; it differs between `--repeat-each` repeats. */
	id: string(),
	/**
	* The project and title path: one test across its retries and repeats, and unique in a run
	* (Playwright refuses two tests with the same title in one file). Upload compares this.
	*/
	title: string(),
	retry: number$1().int().nonnegative(),
	repeat: number$1().int().nonnegative()
});
const ScreenshotSidecarSchema = SidecarEntrySchema.extend({
	version: literal(2),
	/**
	* The screenshot's name. The Playwright fixture writes into Playwright's per-test output
	* folder, whose path isn't the name; without one, the name is the PNG's path.
	*/
	name: ScreenshotNameSchema.optional(),
	/** The PNG this describes; upload refuses a pair that doesn't match (an interrupted capture). */
	sha256: Sha256Schema.optional(),
	test: SidecarTestSchema.optional(),
	capture_evidence: CaptureEvidenceSchema.optional(),
	rerun: CaptureRerunSchema.optional(),
	/** Local Ladle story identity and capture settings. Never uploaded. */
	ladle: LadleCaptureSchema.optional().catch(void 0),
	/** Local Storybook story identity and capture settings. Never uploaded. */
	storybook: StorybookCaptureSchema.optional().catch(void 0)
});
// ../../packages/client/src/git.ts
/** How many ancestors are sent: the service's limit. */
const ANCESTORS = LIMITS.maxAncestors;
/**
* The checkout depth that reaches every ancestor: on a pull request run, HEAD is GitHub's merge
* commit and the ancestors start at its first parent, so the clone needs one commit more.
*/
const FETCH_DEPTH = ANCESTORS + 1;
const PR_REF = /^refs\/pull\/(\d+)\//;
/**
* Where these screenshots were rendered, from git and the GitHub Actions environment.
*
* A pull request run checks out the merge commit GitHub synthesizes, so its reference is the
* base branch tip (the merge's first parent) or its nearest first-parent ancestor with a build.
* Either way the ancestors are `HEAD^1`'s first-parent history. The pull request's own head
* commit, which its check run is posted on, comes from the event file.
*/
async function gitContext(run, env, readText) {
	const git = (...args) => run("git", [...trustWorkspace(env), ...args]);
	const commit = await git("rev-parse", "HEAD");
	let ancestors = [];
	try {
		ancestors = (await git("rev-list", "--first-parent", `--max-count=${ANCESTORS}`, "HEAD^1")).split("\n").filter(Boolean);
	} catch {}
	const warning = ancestors.length < ANCESTORS && await isShallow(git) ? shallowWarning(ancestors.length) : void 0;
	const extra = warning ? { warning } : {};
	const prMatch = env.GITHUB_REF?.match(PR_REF);
	if (env.GITHUB_EVENT_NAME?.startsWith("pull_request") && prMatch && env.GITHUB_HEAD_REF) return {
		commit,
		branch: env.GITHUB_HEAD_REF,
		base_branch: env.GITHUB_BASE_REF || void 0,
		pr: Number(prMatch[1]),
		...await pullRequestHead(env, readText).then((head) => ({
			head_sha: head?.head_sha,
			...pullTitle(head)
		})),
		ancestors,
		...extra
	};
	return {
		commit,
		branch: env.GITHUB_REF_NAME || env.CI_COMMIT_REF_NAME || env.BUILDKITE_BRANCH || env.BRANCH_NAME || env.CIRCLE_BRANCH || await git("rev-parse", "--abbrev-ref", "HEAD"),
		ancestors,
		...extra
	};
}
/** `git rev-parse --is-shallow-repository` (git 2.15+); anything but "true" counts as a full clone. */
async function isShallow(git) {
	return await git("rev-parse", "--is-shallow-repository").catch(() => "") === "true";
}
function shallowWarning(found) {
	return `warning: this is a shallow clone, so git read ${found} of the last ${ANCESTORS} commits; a build is compared with the nearest of them that has a build, so it may find none. Fetch more history: in GitHub Actions, actions/checkout with \`fetch-depth: ${FETCH_DEPTH}\``;
}
/**
* In GitHub Actions, trust the job's own checkout for these read-only commands. A job in a
* container (Playwright's image, say) runs as a different user than the one that owns the
* checkout, and git then refuses the repository as "dubious ownership". `-c safe.directory` counts
* only for this command and only for the workspace; the user's git config is left alone.
*/
function trustWorkspace(env) {
	return env.GITHUB_ACTIONS === "true" && env.GITHUB_WORKSPACE ? ["-c", `safe.directory=${env.GITHUB_WORKSPACE}`] : [];
}
/**
* On a `pull_request*` run, the pull request's number and head commit from the event payload at
* `GITHUB_EVENT_PATH`. Undefined on other events, or when the file is missing, unreadable,
* malformed, or names a different pull request than `GITHUB_REF`: none of that fails an upload,
* the build just gets no check run.
*/
async function pullRequestHead(env, readText) {
	if (!env.GITHUB_EVENT_NAME?.startsWith("pull_request") || !env.GITHUB_EVENT_PATH) return void 0;
	let event;
	try {
		event = JSON.parse(await readText(env.GITHUB_EVENT_PATH));
	} catch {
		return;
	}
	const pull = event?.pull_request;
	const title = typeof pull?.title === "string" ? pull.title.trim().slice(0, 256) : "";
	const at = typeof pull?.updated_at === "string" ? Date.parse(pull.updated_at) : NaN;
	const parsed = GitHubContextSchema.safeParse({
		head_sha: pull?.head?.sha,
		pr: pull?.number,
		...title ? { title } : {},
		...title && at >= 0 ? { title_at: at } : {}
	});
	if (!parsed.success) return void 0;
	const refPr = env.GITHUB_REF?.match(PR_REF)?.[1];
	if (refPr !== void 0 && Number(refPr) !== parsed.data.pr) return void 0;
	return parsed.data;
}
/** The title an event gave, and when, if it gave one: for `GitContext` and the build's `github`. */
function pullTitle(event) {
	const { title, title_at } = event ?? {};
	return {
		...title === void 0 ? {} : { title },
		...title_at === void 0 ? {} : { title_at }
	};
}
/**
* Whether the event payload identifies a pull request from another repository.
* False whenever the payload can't tell.
*/
async function fromFork(env, readText) {
	if (!env.GITHUB_EVENT_NAME?.startsWith("pull_request") || !env.GITHUB_EVENT_PATH) return false;
	let event;
	try {
		event = JSON.parse(await readText(env.GITHUB_EVENT_PATH));
	} catch {
		return false;
	}
	const head = event?.pull_request?.head?.repo?.full_name;
	const base = event?.pull_request?.base?.repo?.full_name;
	return typeof head === "string" && typeof base === "string" && head !== base;
}
// ../../packages/client/package.json
var name = "@visualtests/client";
var version = "0.2.0";
// ../../packages/client/src/deadline.ts
/** Bound the caller even when a custom fetch, credential source or sleep ignores cancellation.
* Check the clock as well as the timer: a buffered response can resume before the timer runs. */
async function within(clock, at, expired, run) {
	const { now } = clock;
	const controller = new AbortController();
	const signal = clock.signal ? AbortSignal.any([clock.signal, controller.signal]) : controller.signal;
	const cancellation = () => signal.reason instanceof DOMException || signal.reason instanceof Error ? signal.reason : new DOMException("Cancelled", "AbortError");
	const check = () => {
		if (signal.aborted) throw cancellation();
		if (now() >= at) {
			controller.abort(expired);
			throw expired;
		}
	};
	check();
	let timer;
	const arm = () => {
		const remaining = at - now();
		timer = remaining > 0x7fffffff ? setTimeout(arm, 0x7fffffff) : setTimeout(() => controller.abort(expired), Math.ceil(remaining));
	};
	arm();
	let abort;
	const cancelled = new Promise((_, reject) => {
		abort = () => reject(cancellation());
		signal.addEventListener("abort", abort, { once: true });
	});
	try {
		const work = new Promise((resolve) => resolve(run({
			now,
			at,
			signal,
			check
		})));
		return await Promise.race([work, cancelled]);
	} finally {
		clearTimeout(timer);
		signal.removeEventListener("abort", abort);
		check();
	}
}
async function wait(deadline, ms, sleep) {
	deadline.check();
	const delay = Math.min(ms, deadline.at - deadline.now());
	if (sleep) await sleep(delay);
	else {
		const { signal } = deadline;
		let timer;
		let stop;
		await new Promise((resolve) => {
			stop = () => {
				clearTimeout(timer);
				resolve();
			};
			signal.addEventListener("abort", stop, { once: true });
			timer = setTimeout(resolve, delay);
		});
		signal.removeEventListener("abort", stop);
	}
	deadline.check();
}
// ../../packages/client/src/retry.ts
function backoff(attempt, retryAfter, random = Math.random, now = Date.now) {
	const delay = retryAfterMs(retryAfter, now);
	if (delay !== void 0) return Math.min(3e4, delay);
	const ceiling = Math.min(500 * 2 ** (attempt - 1), 1e4);
	return Math.round(ceiling * (1 + random()) / 2);
}
const RATE_LIMIT_WAIT_BUDGET_MS = TRAFFIC_LIMITS.period * 1e3;
const REQUEST_MS = 6e5;
const ATTEMPT_MS = 3e5;
/** Nested calls (notably OIDC refresh) never reset the calling operation's clock. */
function requestDeadline(options, parent, run) {
	const now = parent?.now ?? options.now ?? Date.now;
	const at = now() + REQUEST_MS;
	if (parent && parent.at <= at) return run(parent);
	return within({
		now,
		signal: parent?.signal ?? options.signal
	}, at, new DOMException("Request deadline exceeded", "TimeoutError"), run);
}
/** A discarded response may have another reader, so don't wait for cancellation. */
function discard(response) {
	response.body?.cancel().catch(() => void 0);
}
async function send(fetch, url, init, deadline) {
	const response = await fetch(url, {
		...init,
		signal: deadline.signal
	});
	try {
		deadline.check();
	} catch (error) {
		discard(response);
		throw error;
	}
	return response;
}
/** Prepare each attempt before catching transport errors, so a credential refusal isn't retried. */
async function retryFetch(deadline, fetch, url, init, options, networkError, prepare, readError) {
	const attempts = options.attempts ?? 7;
	if (!Number.isSafeInteger(attempts) || attempts < 1) throw new RangeError("attempts must be a positive finite integer");
	let rateLimitWaitLeft = RATE_LIMIT_WAIT_BUDGET_MS;
	for (let attempt = 1;; attempt++) {
		deadline.check();
		await prepare?.();
		deadline.check();
		let refused;
		const request = typeof init === "function" ? init() : {
			init,
			close: void 0
		};
		const exchange = async (scope) => {
			const response = await send(fetch, url, request.init, scope);
			if (response.ok) {
				if (options.readResponse) return {
					response: await options.readResponse(response),
					attempt,
					text: ""
				};
				return {
					response,
					attempt,
					text: await response.text()
				};
			}
			const transient = response.status >= 500 || response.status === 429 || response.status === 408 && options.retryRequestTimeout !== false;
			if (attempt < attempts && transient) {
				const retryAfter = response.headers.get("retry-after");
				const limited = response.status === 429;
				const delay = limited ? retryAfterMs(retryAfter, deadline.now) ?? backoff(attempt, null, options.random, deadline.now) : backoff(attempt, retryAfter, options.random, deadline.now);
				if (!limited || delay <= rateLimitWaitLeft) {
					if (limited) rateLimitWaitLeft -= delay;
					discard(response);
					return { delay };
				}
			}
			refused = response;
			return {
				response,
				attempt,
				text: "",
				errorBody: await readError?.(response)
			};
		};
		let delay;
		try {
			const at = deadline.now() + ATTEMPT_MS;
			const result = at < deadline.at ? await within(deadline, at, new DOMException("Request attempt timed out", "TimeoutError"), exchange) : await exchange(deadline);
			deadline.check();
			if (result.response) return result;
			delay = result.delay;
		} catch (error) {
			deadline.check();
			if (refused) return {
				response: refused,
				attempt,
				text: ""
			};
			if (attempt >= attempts) throw networkError(error, attempt);
			delay = backoff(attempt, null, options.random, deadline.now);
		} finally {
			await request.close?.();
		}
		await wait(deadline, delay, options.sleep);
	}
}
// ../../packages/client/src/api.ts
const EMPTY_PACK_BODY = /* @__PURE__ */ new Uint8Array(0);
const REPLAYABLE_WRITES = /* @__PURE__ */ new Set([
	"shards.register",
	"shards.finalize",
	"suites.agentReviews.put",
	"repos.suites.agentReviews.put",
	"suites.settings.put",
	"repos.suites.settings.put",
	"dev.suites.settings.put",
	"dev.usage.put"
]);
function sdkHeaders(name$1 = name, version$2 = version, runtime = "") {
	return {
		"user-agent": `${name$1.replace("@visualtests/", "visualtests-")}/${version$2}${runtime}`,
		"x-visualtests-sdk": `${name$1}@${version$2}`
	};
}
/**
* The Access service token from `VISUALTESTS_ACCESS_CLIENT_ID` and `VISUALTESTS_ACCESS_CLIENT_SECRET`,
* or undefined when neither is set. One without the other is a mistake worth stopping for: every
* request would be turned away at the edge with nothing to say why.
*/
function accessFromEnv(env) {
	const clientId = env.VISUALTESTS_ACCESS_CLIENT_ID || void 0;
	const clientSecret = env.VISUALTESTS_ACCESS_CLIENT_SECRET || void 0;
	if (clientId === void 0 && clientSecret === void 0) return void 0;
	if (clientId === void 0 || clientSecret === void 0) throw new Error("set both VISUALTESTS_ACCESS_CLIENT_ID and VISUALTESTS_ACCESS_CLIENT_SECRET, or neither");
	return {
		clientId,
		clientSecret
	};
}
/** The request headers that carry an Access service token (none without one). */
function accessHeaders(access) {
	return access ? {
		"cf-access-client-id": access.clientId,
		"cf-access-client-secret": access.clientSecret
	} : {};
}
/** An error response from the service, with its code and details. */
var ApiError = class extends Error {
	status;
	code;
	details;
	requestId;
	retryAfterSeconds;
	rayId;
	constructor(status, code, message, details, requestId, throttle) {
		super(requestId ? `${message} (request ${requestId})` : message);
		this.name = "ApiError";
		this.status = status;
		this.code = code;
		this.details = details;
		this.requestId = requestId;
		this.retryAfterSeconds = throttle?.retryAfterSeconds;
		this.rayId = throttle?.rayId;
	}
};
/** Keep a handle on the source independent of fetch's lock. Closing
* the reader also rejects with the original error of an errored source. */
function streamingRequest(method, headers, source) {
	const reader = source.getReader();
	let closing;
	const close = () => closing ??= reader.cancel();
	return {
		init: {
			method,
			headers,
			body: new ReadableStream({
				async pull(controller) {
					const next = await reader.read();
					if (next.done) controller.close();
					else controller.enqueue(next.value);
				},
				cancel: close
			}, { highWaterMark: 0 }),
			redirect: "manual",
			duplex: "half"
		},
		close
	};
}
/**
* Retry reads and repeatable writes after transient failures. Builds use a nonce for retry
* identity, packs are content addressed, and shard registration and finalization are idempotent.
*/
var ApiClient = class {
	baseUrl;
	token;
	fetch;
	retry;
	access;
	sdk;
	constructor(options) {
		this.baseUrl = options.baseUrl.replace(/\/+$/, "");
		this.token = options.token;
		this.fetch = options.fetch ?? fetch;
		this.retry = options;
		this.access = options.access;
		this.sdk = options.sdk ?? sdkHeaders();
	}
	get signal() {
		return this.retry.signal;
	}
	/**
	* Call any endpoint by its id in `@visualtests/shared`'s `endpoints`, typed by its definition:
	* `client.call("builds.get", { params: { id } })`. The named methods below are shorthands.
	*/
	call(id, ...[input]) {
		return this.execute(id, input);
	}
	execute(id, input, parent) {
		const endpoint = endpoints[id];
		const { path, init } = buildEndpointRequest(endpoint, input);
		const repeatable = init.method === "GET" || REPLAYABLE_WRITES.has(id) || id === "builds.create" && input.body.nonce !== void 0;
		return requestDeadline(this.retry, parent, (deadline) => this.request(path, init, repeatable, deadline, void 0, "responseContentType" in endpoint ? endpoint.responseContentType : void 0));
	}
	createBuild(body) {
		return this.call("builds.create", { body });
	}
	register(buildId, shard, screenshots) {
		return this.call("shards.register", {
			params: {
				id: buildId,
				shard
			},
			body: { screenshots: [...screenshots] }
		});
	}
	uploadPack(buildId, pack) {
		const length = "length" in pack ? pack.length : pack.body.byteLength;
		const { path, init } = buildEndpointRequest(endpoints["packs.upload"], {
			params: { id: buildId },
			body: "length" in pack ? EMPTY_PACK_BODY : pack.body,
			headers: { "x-pack-length": String(length) }
		});
		return requestDeadline(this.retry, void 0, (deadline) => this.request(path, init, true, deadline, "length" in pack ? pack.body : void 0));
	}
	finalize(buildId, shard) {
		return this.call("shards.finalize", { params: {
			id: buildId,
			shard
		} });
	}
	getBuild(buildId, wait) {
		return this.execute("builds.get", { params: { id: buildId } }, wait);
	}
	results(buildId) {
		return this.call("builds.results", { params: { id: buildId } });
	}
	/** One page of a build's screenshots, with decisions and image links (review scope). */
	screenshots(buildId, query = {}) {
		return this.call("builds.screenshots", {
			params: { id: buildId },
			query
		});
	}
	/** Approve, reject or clear (null) decisions on a build's changes (review scope). */
	review(buildId, decisions) {
		return this.call("builds.review", {
			params: { id: buildId },
			body: { decisions: [...decisions] }
		});
	}
	/** A pull request's latest build per suite and its review progress (review scope). */
	pull(pr) {
		return this.call("pulls.get", { params: { pr } });
	}
	async request(path, { method, headers: contractHeaders, body }, repeatable, deadline, stream, responseContentType) {
		const headers = {
			...contractHeaders,
			...accessHeaders(this.access),
			...this.sdk
		};
		const token = this.token;
		if (typeof token === "string" && token) headers.authorization = `Bearer ${token}`;
		const target = URL.parse(`${this.baseUrl}${path}`);
		const origin = target?.origin ?? "the configured API";
		const operation = `${method} ${path.split("?")[0]}`;
		const { response, text, errorBody } = await retryFetch(deadline, this.fetch, `${this.baseUrl}${path}`, stream ? () => streamingRequest(method, headers, stream()) : {
			method,
			headers,
			body,
			redirect: "manual"
		}, {
			...this.retry,
			attempts: repeatable ? this.retry.attempts : 1,
			readResponse: responseContentType === void 0 ? void 0 : async (response) => {
				if (response.headers.get("content-type") !== responseContentType) return response;
				return new Response(await response.arrayBuffer(), response);
			}
		}, (error, attempts) => {
			const cause = error?.cause?.code;
			const detail = typeof cause === "string" && /^[A-Z0-9_]+$/.test(cause) ? cause : "network error";
			return new ApiError(0, "unreachable", `could not reach ${origin} (${operation}): ${detail} after ${attempts} attempt${attempts === 1 ? "" : "s"}. Check --api / VISUALTESTS_API includes https:// and is reachable from this runner.`);
		}, typeof token === "function" ? async () => {
			headers.authorization = `Bearer ${await token(deadline)}`;
		} : void 0, (response) => response.status >= 400 && response.status !== 429 ? response.json() : void 0);
		if (response.type === "opaqueredirect" || response.status >= 300 && response.status < 400) {
			discard(response);
			const location = response.headers.get("location");
			const destination = location && URL.parse(location, target?.href)?.origin;
			throw new ApiError(response.status, "redirected", `${operation} was redirected${destination ? ` to ${destination}` : ""} instead of answered: check --api is the visualtests API, and, behind Cloudflare Access, set VISUALTESTS_ACCESS_CLIENT_ID and VISUALTESTS_ACCESS_CLIENT_SECRET`);
		}
		if (response.ok) {
			if (responseContentType !== void 0) {
				const type = response.headers.get("content-type");
				if (type === responseContentType) return response;
				discard(response);
				throw new ApiError(response.status, "unexpected_content_type", `${operation} expected ${responseContentType}; received ${type ?? "no content type"}.`);
			}
			try {
				return JSON.parse(text);
			} catch {
				const type = response.headers.get("content-type") ?? "no content type";
				throw new ApiError(response.status, "not_json", `${operation} answered ${response.status} with ${type}, not JSON: is ${origin} the visualtests API?`);
			}
		}
		if (response.status === 429) {
			const throttle = describeThrottle(response.headers, deadline.now);
			discard(response);
			throw new ApiError(429, throttle.code, throttle.message, void 0, throttle.requestId, throttle);
		}
		const requestId = response.headers.get("x-request-id") ?? void 0;
		const error = errorBody;
		throw new ApiError(response.status, error?.error?.code ?? "http_error", error?.error?.message ?? `${operation} failed with ${response.status}`, error?.error?.details, requestId);
	}
};
// ../../packages/client/src/api-url.ts
const DEFAULT_API = "https://api.visualtests.dev";
const LOOPBACK = /* @__PURE__ */ new Set([
	"localhost",
	"127.0.0.1",
	"[::1]"
]);
/** The upload origin receives credentials. A blank option falls back to the environment. */
function apiOrigin(option, environment, fallback = DEFAULT_API) {
	const raw = option?.trim() || environment?.trim() || fallback;
	const url = URL.parse(raw);
	if (!/^https?:\/\//i.test(raw) || !url || !(url.protocol === "https:" || url.protocol === "http:" && LOOPBACK.has(url.hostname))) throw new Error("the API URL must start with https:// (plain http is allowed only on loopback)");
	if (url.username || url.password || url.pathname !== "/" || url.href.includes("?") || url.href.includes("#")) throw new Error("give only the API origin, such as https://api.visualtests.dev, without credentials, path, query or fragment");
	return url.origin;
}
// ../../packages/client/src/files.ts
/**
* The screenshots in a directory.
*
* Where `@visualtests/playwright` captured (any `<file>.png.visualtests.json` sidecar beside its
* PNG under the directory): exactly the PNGs that have a sidecar, named by it. The fixture writes
* into Playwright's `test-results`, whose other PNGs (failure screenshots, say) aren't screenshots
* to compare. The sidecar adds ignore rectangles and capture metadata, and an `unstable` capture
* is sent as `meta.unstable`. Sidecars are never uploaded, and one without its PNG is ignored.
* When a name was taken more than once, see `pickScreenshots`.
*
* For other tools, use each PNG’s relative path without its extension.
*/
async function scanScreenshots(dir, options = {}) {
	const { requireSidecars, shareRerun } = typeof options === "boolean" ? { requireSidecars: options } : options;
	const all = await readdir(dir, {
		recursive: true,
		withFileTypes: true
	});
	if (all.some((file) => file.name === ".visualtests-ladle-in-progress" && basename(file.parentPath) === ".vt" && file.isFile())) throw new Error(`Story capture in progress or interrupted under ${dir}; finish or recover the capture before uploading`);
	if (all.some((file) => file.name === ".visualtests-cypress-in-progress" && file.isFile())) throw new Error(`Cypress capture in progress or interrupted under ${dir}; rerun Cypress before uploading`);
	const paths = new Set(all.filter((file) => file.isFile()).map((file) => join(file.parentPath, file.name)));
	const pngs = [...paths].filter((path) => path.toLowerCase().endsWith(".png")).sort();
	const captured = pngs.filter((path) => paths.has(`${path}${SIDECAR_SUFFIX}`));
	let candidates;
	if (captured.length) {
		candidates = [];
		for (const path of captured) {
			const sidecar = await readSidecar(`${path}${SIDECAR_SUFFIX}`);
			candidates.push({
				path,
				name: sidecar.name ?? pathName(dir, path),
				test: sidecar.test,
				extra: sidecar,
				source: "sidecar"
			});
		}
	} else {
		const obsolete = all.find((file) => file.isFile() && file.name === "visualtests.json");
		if (obsolete && pngs.length) throw new Error(`${join(obsolete.parentPath, obsolete.name)} is a retired capture manifest; capture again to generate per-image sidecars`);
		const playwrightRoots = all.filter((file) => file.isFile() && file.name === ".last-run.json").map((file) => relative(dir, file.parentPath));
		candidates = pngs.filter((path) => {
			const name = relative(dir, path);
			if (requireSidecars || playwrightRoots.some((root) => !root || name.startsWith(root + sep))) return false;
			return !(basename(dir) === "test-results" && /[/\\](?:test-(?:failed|finished)-\d+|[^/\\]+-(?:actual|expected|diff))\.png$/.test(name));
		}).map((path) => ({
			path,
			name: pathName(dir, path),
			source: "raw"
		}));
	}
	const selected = pickScreenshots(candidates);
	const source = {
		sidecar: 0,
		raw: 0,
		skipped: pngs.length - selected.length
	};
	const screenshots = [];
	for (const { path, name, extra, source: kind } of selected) {
		source[kind]++;
		const parsedName = ScreenshotNameSchema.safeParse(name);
		if (!parsedName.success) throw new Error(`${path}: invalid screenshot name: ${parsedName.error.message}`);
		const bytes = await readPngBytes(path);
		const header = readPngHeader(bytes);
		if (!header.ok) throw new Error(`${path}: ${header.error}`);
		const sha256 = await sha256Hex(bytes);
		if (extra?.sha256 !== void 0 && extra.sha256 !== sha256) throw new Error(`${path}${SIDECAR_SUFFIX} describes another image than ${path} (an interrupted capture?); capture again`);
		const { width, height } = header.header;
		const entry = {
			name,
			sha256,
			width,
			height,
			ignore: []
		};
		if (extra) {
			entry.ignore = extra.ignore;
			entry.capture_evidence = extra.capture_evidence;
			if (!captureSizeMatches(entry)) throw new Error(`${path}: capture evidence dimensions do not match the PNG`);
			if (extra.rerun) {
				if (entry.capture_evidence) entry.capture_project = await sha256Hex(new TextEncoder().encode(extra.rerun.project));
				if (shareRerun) {
					const shared = SharedCaptureRerunSchema.safeParse(extra.rerun);
					if (shared.success) entry.rerun_selector = shared.data;
				}
			}
			const meta = extra.unstable ? {
				...extra.meta,
				unstable: true
			} : extra.meta;
			if (meta) entry.meta = meta;
		}
		const size = bytes.length;
		const blocks = size <= BLOCK_SIZE ? [sha256] : [];
		if (size > BLOCK_SIZE) for (let offset = 0; offset < size; offset += BLOCK_SIZE) blocks.push(await sha256Hex(bytes.subarray(offset, offset + BLOCK_SIZE)));
		screenshots.push({
			entry,
			size,
			read: () => readAgain(path, sha256),
			stream: () => verifiedBlocks(path, size, blocks)
		});
	}
	return {
		screenshots,
		source
	};
}
/**
* One PNG per screenshot name, sorted by name. Playwright keeps every attempt's output, so a test
* can leave a name more than once: its last retry wins, and of `--repeat-each` repeats, the last
* repeat. Refused: one name taken by two different tests (compared by title, which a test keeps
* across retries and repeats), and names differing only in case, which macOS and Windows store as
* one file. The capture SDK can't see these: each test writes into its own output folder, and
* shards run on other machines.
*/
function pickScreenshots(candidates) {
	const byName = /* @__PURE__ */ new Map();
	for (const one of candidates) {
		const key = one.name.toLowerCase();
		const other = byName.get(key);
		if (!other) {
			byName.set(key, one);
			continue;
		}
		const mine = one.test?.title ?? one.path;
		const theirs = other.test?.title ?? other.path;
		if (one.name !== other.name) throw new Error(`screenshots "${other.name}" (${theirs}) and "${one.name}" (${mine}) differ only in case: macOS and Windows store them as one file; give each its own name`);
		if (mine !== theirs) throw new Error(`screenshot "${one.name}" was taken by two tests, ${theirs} and ${mine}; give each test's screenshots their own names`);
		if (attempt(one) > attempt(other)) byName.set(key, one);
	}
	return [...byName.values()].sort((a, b) => a.name < b.name ? -1 : 1);
}
/** Later repeats win, then later retries. Only one test's candidates are compared. */
function attempt(candidate) {
	const test = candidate.test;
	return test.repeat * 1e6 + test.retry;
}
/** A screenshot's own sidecar. */
async function readSidecar(path) {
	const parsed = ScreenshotSidecarSchema.safeParse(await readJson(path));
	if (!parsed.success) throw new Error(`${path}: not a visualtests sidecar: ${parsed.error.message}`);
	return parsed.data;
}
async function readJson(path) {
	try {
		return JSON.parse(await readFile(path, "utf8"));
	} catch (error) {
		throw new Error(`${path}: ${error.message}`);
	}
}
function pathName(dir, path) {
	return slashed(relative(dir, path)).replace(/\.png$/i, "");
}
/** Read one byte beyond the limit to detect oversize files even if they grow during capture. */
async function readPngBytes(path) {
	const bytes = new Uint8Array(await arrayBuffer(createReadStream(path, { end: LIMITS.maxPngBytes })));
	if (bytes.length > LIMITS.maxPngBytes) throw new Error(`${path}: an image is over ${LIMITS.maxPngBytes} bytes`);
	return bytes;
}
const BLOCK_SIZE = 1048576;
async function* verifiedBlocks(path, size, digests) {
	const file = await open$1(path, "r");
	try {
		for (let offset = 0; offset < size; offset += BLOCK_SIZE) {
			const length = Math.min(BLOCK_SIZE, size - offset);
			const bytes = new Uint8Array(length + Number(offset + length === size));
			let used = 0;
			while (used < bytes.length) {
				const { bytesRead } = await file.read(bytes, used, bytes.length - used);
				if (!bytesRead) break;
				used += bytesRead;
			}
			const block = bytes.subarray(0, used);
			if (used !== length || await sha256Hex(block) !== digests[offset / BLOCK_SIZE]) throw new Error(`${path} changed after it was read; capture again`);
			yield block;
		}
	} finally {
		await file.close();
	}
}
/** A file's bytes once more, refused if they aren't the ones that were hashed. */
async function readAgain(path, sha256) {
	const bytes = await readPngBytes(path);
	if (await sha256Hex(bytes) !== sha256) throw new Error(`${path} changed after it was read; capture again`);
	return bytes;
}
function slashed(path) {
	return path.split(sep).join("/");
}
// ../../packages/client/src/oidc.ts
/** The audience the service accepts (`OIDC_AUDIENCE` in the service's wrangler.jsonc). */
const OIDC_AUDIENCE = "visualtests";
/** A token is renewed this long before its `exp`, so none lapses while a request is in flight. */
const RENEW_BEFORE_MS = 6e4;
/**
* A token source for the job's OIDC token, or undefined outside a job that may request one.
* GitHub's tokens last minutes and an upload that waits for its result can outlast one, so the
* token is fetched on the first request and again once it's near its expiry, not once up front.
*/
function githubOidcToken(env, fetch, now = Date.now, retry = {}) {
	const url = env.ACTIONS_ID_TOKEN_REQUEST_URL;
	const bearer = env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
	if (!url || !bearer) return void 0;
	let cached;
	return (parent) => requestDeadline({
		...retry,
		now
	}, parent, async (deadline) => {
		if (cached && now() < cached.expires - RENEW_BEFORE_MS) return cached.token;
		const request = new URL(url);
		request.searchParams.set("audience", OIDC_AUDIENCE);
		const { response, text, attempt } = await retryFetch(deadline, fetch, request, {
			headers: { authorization: `bearer ${bearer}` },
			redirect: "error"
		}, {
			...retry,
			now,
			retryRequestTimeout: false
		}, (_error, attempts) => /* @__PURE__ */ new Error(`could not reach GitHub for an OIDC token after ${attempts} attempts`));
		if (!response.ok) {
			discard(response);
			const hint = response.status === 401 || response.status === 403 ? "; the job needs `permissions: id-token: write`" : ` after ${attempt} attempt(s)`;
			throw new Error(`GitHub refused an OIDC token (${response.status})${hint}`);
		}
		let payload;
		try {
			payload = JSON.parse(text);
		} catch {
			throw new Error("GitHub's OIDC token response was not valid JSON");
		}
		const value = payload?.value;
		if (typeof value !== "string" || !value) throw new Error("GitHub's OIDC token response has no token");
		cached = {
			token: value,
			expires: expiresAt(value)
		};
		return value;
	});
}
/** A JWT's `exp` in milliseconds, or 0 when it can't be read: such a token is fetched afresh each time. */
function expiresAt(jwt) {
	try {
		const payload = JSON.parse(atob((jwt.split(".")[1] ?? "").replace(/-/g, "+").replace(/_/g, "/")));
		return typeof payload.exp === "number" ? payload.exp * 1e3 : 0;
	} catch {
		return 0;
	}
}
// ../../packages/client/src/upload.ts
/** Statuses after which a build no longer changes on its own. */
const SETTLED = /* @__PURE__ */ new Set([
	"passed",
	"changes_requested",
	"accepted",
	"rejected",
	"expired",
	"failed",
	"superseded"
]);
/** The build was still running when `uploadShard` stopped waiting for it. */
var StillRunning = class extends Error {
	build;
	constructor(build) {
		super(`build ${build.id} is still ${build.status}; gave up waiting`);
		this.name = "StillRunning";
		this.build = build;
	}
};
/** Split images into packs of at most 1,000 images and 48 MB (manifest included, with room to spare). */
function planPacks(images, sizeOf) {
	const budget = LIMITS.maxPackBytes - LIMITS.maxPackManifestBytes - 4;
	const packs = [];
	let current = [];
	let bytes = 0;
	for (const image of images) {
		const size = sizeOf(image);
		if (current.length && (current.length === LIMITS.imagesPerPack || bytes + size > budget)) {
			packs.push(current);
			current = [];
			bytes = 0;
		}
		current.push(image);
		bytes += size;
	}
	if (current.length) packs.push(current);
	return packs;
}
function checkScreenshotCount(count) {
	if (count > LIMITS.screenshotsPerBuild) throw new Error(`${count.toLocaleString("en-US")} screenshots; a build holds at most ${LIMITS.screenshotsPerBuild.toLocaleString("en-US")}: split them into suites`);
}
/**
* Upload one shard of a build: create (or join, by nonce), register, upload what's missing,
* finalize, and optionally wait for the result.
*/
async function uploadShard(options) {
	const { client, screenshots, shard = 0, log = () => {} } = options;
	const now = options.now ?? Date.now;
	const entries = screenshots.map((screenshot) => screenshot.entry);
	checkScreenshotCount(entries.length);
	const created = await client.createBuild({
		...options.build,
		nonce: options.build.nonce ?? crypto.randomUUID(),
		screenshots: entries.length || void 0
	});
	const mode = options.build.mode ?? "full";
	if ((created.mode ?? "full") !== mode) throw new Error(`The service did not confirm the requested ${mode} upload mode`);
	if (options.forkPreview && !created.fork_preview) throw new Error("The service did not confirm the requested fork preview.");
	options.onBuild?.(created);
	if (created.fork_preview) log(`Fork preview #${created.number} (${created.id})`);
	else {
		const reference = created.reference_reason ? referenceExplanation(created.suite, created.reference_reason) : `reference ${created.reference_build_id ?? "none"}`;
		log(`${created.mode === "subset" ? "Subset build" : "Build"} #${created.number} (${created.id}), ${reference}`);
		if (mode === "full" && created.reference_build_id === null) log("Screenshot removals could not be checked.");
	}
	const { missing } = await client.register(created.id, shard, entries);
	try {
		await uploadMissing(client, created.id, screenshots, missing, log);
	} catch (error) {
		if (!(error instanceof ApiError) || error.code !== "registration_required") throw error;
		const refreshed = await client.register(created.id, shard, entries);
		await uploadMissing(client, created.id, screenshots, refreshed.missing, log);
	}
	let finalizedResult;
	try {
		finalizedResult = await client.finalize(created.id, shard);
	} catch (error) {
		if (!(error instanceof ApiError) || error.code !== "images_missing") throw error;
		const again = error.details.missing;
		await uploadMissing(client, created.id, screenshots, again, log);
		finalizedResult = await client.finalize(created.id, shard);
	}
	const finalized = finalizedResult.build;
	options.onFinalized?.(finalizedResult);
	if (!entries.length) log(`shard ${shard} of 0..${finalized.shards - 1} had no screenshots; finalized it empty`);
	if (options.wait === false) return finalized;
	const timeout = options.timeoutMs ?? 6e5;
	let deadline = now() + timeout;
	let build = finalized;
	const rerun = options.waitForRerun === true;
	if (rerun && build.status === "pending" && build.rerun?.settles_at) {
		const at = new Date(build.rerun.settles_at).toISOString().slice(11, 19);
		log(`Build #${build.number} is a re-run: shards that haven't uploaded by ${at} UTC are reused from build #${build.rerun.build_number} of the previous attempt. Waiting for the result.`);
	}
	while (!SETTLED.has(build.status)) {
		if (build.status === "pending" && !(rerun && build.rerun?.settles_at)) return build;
		deadline = Math.max(deadline, (build.rerun?.settles_at ?? 0) + timeout);
		build = await within({
			now,
			signal: client.signal
		}, deadline, new StillRunning(build), async (remaining) => {
			await wait(remaining, options.pollMs ?? 1e3, options.sleep);
			return client.getBuild(created.id, remaining);
		});
		options.onBuild?.(build);
	}
	return build;
}
async function uploadMissing(client, buildId, screenshots, missing, log) {
	const wanted = new Set(missing);
	const sources = uniqueImages(screenshots.filter((screenshot) => wanted.has(screenshot.entry.sha256)));
	const packs = planPacks(sources, sizeOf);
	log(`Uploading ${sources.length} of ${screenshots.length} images in ${packs.length} pack(s)`);
	for (const pack of packs) {
		const entries = pack.map((shot) => ({
			length: sizeOf(shot),
			sha256: shot.entry.sha256
		}));
		const manifest = encodePackManifest(entries);
		const length = entries.reduce((sum, entry) => sum + entry.length, manifest.length);
		await client.uploadPack(buildId, {
			length,
			body: () => packStream(manifest, pack)
		});
	}
}
function uniqueImages(screenshots) {
	return [...new Map(screenshots.map((shot) => [shot.entry.sha256, shot])).values()];
}
function sizeOf(screenshot) {
	return "image" in screenshot ? screenshot.image.bytes.length : screenshot.size;
}
async function* packBytes(manifest, screenshots) {
	yield manifest;
	for (const shot of screenshots) if ("image" in shot) yield shot.image.bytes;
	else if (shot.stream) yield* shot.stream();
	else yield await shot.read();
}
function packStream(manifest, screenshots) {
	const chunks = packBytes(manifest, screenshots);
	return new ReadableStream({
		async pull(controller) {
			const next = await chunks.next();
			if (next.done) controller.close();
			else controller.enqueue(next.value);
		},
		async cancel() {
			await chunks.return(void 0);
		}
	}, { highWaterMark: 0 });
}
// ../../packages/client/src/upload-preview.ts
/** The service decides which hashes it already has. Offline totals assume every distinct image is missing. */
function printUploadPreview(scan, input, shard, json, out) {
	const { ancestors, ...build } = input;
	const source = scan.source;
	const images = uniqueImages(scan.screenshots);
	const screenshots = scan.screenshots.map(({ entry }) => ({
		name: entry.name,
		width: entry.width,
		height: entry.height,
		ignoreRects: entry.ignore.length,
		capture_evidence: entry.capture_evidence,
		rerun_selector: entry.rerun_selector,
		unstable: entry.meta?.unstable === true
	}));
	const preview = {
		build: {
			...build,
			ancestorCount: ancestors.length
		},
		shard,
		source,
		uniqueImages: images.length,
		maxPacks: planPacks(images, sizeOf).length,
		imageBytes: images.reduce((bytes, image) => bytes + sizeOf(image), 0),
		unstable: screenshots.filter((shot) => shot.unstable).length,
		screenshots
	};
	if (json) {
		out(JSON.stringify(preview));
		return;
	}
	out(`Suite ${build.suite} on ${build.branch} at ${build.commit}, PR ${build.pr ?? "none"}, ${ancestors.length} ancestors`);
	if (build.mode === "subset") out("Subset build · only these screenshots will be compared");
	out(`Shard ${shard} (0-based, ${build.shards} total), nonce ${build.nonce}`);
	out(`${screenshots.length} screenshots (${preview.unstable} unstable), ${source.sidecar} from sidecars, ${source.raw} raw PNGs, ${source.skipped} skipped`);
	out(`Up to ${preview.maxPacks} pack(s) and ${preview.imageBytes} bytes of PNG data if all ${images.length} distinct images are missing`);
	for (const shot of screenshots) out(`  ${shot.name}  ${shot.width}x${shot.height}  ${shot.ignoreRects} ignore rects${shot.unstable ? "  unstable" : ""}`);
}
// ../../packages/client/src/upload-command.ts
/** `visualtests upload <dir> --suite <name> …`: upload one shard and report the build. */
async function uploadCommand(dir, values, deps) {
	const failed = (error) => {
		deps.err(error);
		return {
			code: 2,
			error
		};
	};
	if (values.subset && values["allow-removals"]) return failed("--allow-removals is only available for full builds");
	let api;
	try {
		api = apiOrigin(values.api, deps.env.VISUALTESTS_API);
	} catch (error) {
		return failed(`error: ${error.message}`);
	}
	const bearer = deps.forkPreviewToken ? void 0 : values.token || deps.env.VISUALTESTS_TOKEN;
	const token = bearer || deps.forkPreviewToken || githubOidcToken(deps.env, deps.fetch, Date.now, { sleep: deps.sleep });
	if (!token && !values["dry-run"]) return failed(await noTokenAdvice(deps));
	let access;
	try {
		if (!values["dry-run"] && !deps.forkPreviewToken) access = accessFromEnv(deps.env);
	} catch (error) {
		return failed(`error: ${error.message}`);
	}
	const seen = {};
	try {
		const flags = uploadFlags(values, deps.env);
		if (typeof flags === "string") return failed(flags);
		const git = values.commit && values.branch ? null : await gitContext(deps.run, deps.env, deps.readText);
		if (git?.warning) deps.err(git.warning);
		const branch = values.branch ?? git.branch;
		if (branch === "HEAD") return failed("git is on a detached HEAD, so the branch isn't known: give --branch <name>");
		const pr = values.pr ? Number(values.pr) : git?.pr;
		const event = git ?? await pullRequestHead(deps.env, deps.readText);
		const headSha = values["head-sha"] ?? (event?.pr === pr ? event?.head_sha : void 0);
		if (values["head-sha"] && pr === void 0) return failed("--head-sha is a pull request's head commit: give --pr too");
		const scan = await (deps.scanScreenshots ?? scanScreenshots)(dir, {
			requireSidecars: values["require-sidecars"],
			shareRerun: values["share-rerun"]
		});
		const { screenshots } = scan;
		if (!screenshots.length && flags.shards === 1) return failed(`no .png files under ${dir}`);
		const buildInput = CreateBuildSchema.parse({
			suite: values.suite,
			commit: values.commit ?? git.commit,
			branch,
			base_branch: values["base-branch"] ?? git?.base_branch,
			pr,
			...pr !== void 0 && headSha ? { github: {
				head_sha: headSha,
				pr,
				...event?.pr === pr ? pullTitle(event) : {}
			} } : {},
			ancestors: values.ancestor ?? git?.ancestors ?? [],
			shards: flags.shards,
			...values.subset && { mode: "subset" },
			...values["allow-removals"] && { allow_mass_removal: true },
			nonce: flags.nonce,
			...flags.rerunOf === void 0 ? {} : { rerun_of: flags.rerunOf }
		});
		if (values["dry-run"]) {
			checkScreenshotCount(screenshots.length);
			printUploadPreview(scan, buildInput, flags.shard, values.json === true, deps.out);
			return { code: 0 };
		}
		const client = new ApiClient({
			baseUrl: api,
			token,
			fetch: deps.fetch,
			sleep: deps.sleep,
			access,
			sdk: deps.sdk
		});
		const failOnChanges = values["fail-on-changes"] === true;
		let build;
		try {
			build = await uploadShard({
				client,
				forkPreview: Boolean(deps.forkPreviewToken),
				screenshots,
				shard: flags.shard,
				wait: !values["no-wait"],
				waitForRerun: failOnChanges,
				timeoutMs: flags.timeoutMinutes * 6e4,
				sleep: deps.sleep,
				log: deps.out,
				onBuild: (latest) => {
					seen.build = latest;
				},
				onFinalized: (finalized) => {
					seen.build = finalized.build;
					seen.reviewUrl = finalized.review_url;
				},
				build: buildInput
			});
		} catch (error) {
			if (!(error instanceof StillRunning)) throw error;
			const { reviewUrl } = seen;
			stillRunning(error.build, reviewUrl, flags.timeoutMinutes, failOnChanges, deps);
			return {
				code: failOnChanges ? 2 : 0,
				build: error.build,
				...reviewUrl && { reviewUrl },
				timedOut: true
			};
		}
		const refusal = build.rerun?.refused;
		if (failOnChanges && !values["no-wait"] && build.status === "pending" && refusal) return {
			...failed(`error: build #${build.number} could not reuse shards (${refusal}). Re-run all jobs to get a comparison result. Until then, --fail-on-changes can't pass it.`),
			...seen
		};
		const changes = await report(bearer ? client : void 0, build, seen.reviewUrl, deps);
		return {
			code: exitCode(build, failOnChanges),
			build,
			...seen.reviewUrl && { reviewUrl: seen.reviewUrl },
			...changes && { changes }
		};
	} catch (error) {
		const code = error instanceof ApiError ? error.code : null;
		const hint = code === "shard_finalized" ? "; if several jobs upload the same suite (a matrix, say), use a distinct --suite per matrix job, or make them shards of one build with --shard and --shards" : "";
		const lead = code === "credits_exhausted" && !seen.build ? "out of screenshots, so no build was started. " : "";
		const buildId = code === "credits_exhausted" && seen.build ? ` Build ID: ${seen.build.id}` : "";
		return {
			...failed(`error: ${lead}${error.message}${hint}${buildId}`),
			...seen
		};
	}
}
/**
* Why there's no token for an upload, and what to do. A pull request from a fork gets no OIDC
* token (or secrets) from GitHub, so `id-token: write` would not help there.
*/
async function noTokenAdvice(deps) {
	if (await fromFork(deps.env, deps.readText)) return "no token: for a fork pull request, enable fork PR uploads in the upstream repository’s Visualtests settings and use visualtests-dev/action/fork-preview";
	return "no token: in GitHub Actions, give the job `permissions: id-token: write`; elsewhere, set --token or VISUALTESTS_TOKEN";
}
/** `upload`'s numbers and nonce, checked before anything is sent; a string says what's wrong. */
function uploadFlags(values, env) {
	const count = (raw) => /^\d+$/.test(raw) ? Number(raw) : NaN;
	const shards = count(values.shards ?? "1");
	if (!(shards >= 1 && shards <= LIMITS.maxShards)) return `--shards is how many shards the build has, 1 to ${LIMITS.maxShards}, not ${values.shards}`;
	const shard = count(values.shard ?? "0");
	if (!(shard < shards)) return `--shard is this job's shard counted from 0, so 0 to ${shards - 1} for --shards ${shards}, not ${values.shard} (Playwright's --shard=i/n is --shard $((i - 1)) --shards n)`;
	const timeoutMinutes = Number(values.timeout ?? "10");
	if (!(timeoutMinutes > 0 && Number.isFinite(timeoutMinutes))) return `--timeout is how many minutes to wait for the result, more than 0, not ${values.timeout}`;
	const runId = env.GITHUB_RUN_ID;
	if (values.nonce === void 0 && !runId && shards > 1) return "--shards needs --nonce outside GitHub Actions: give every shard of the build the same one (your CI's run id and the suite, say)";
	if (values.nonce !== void 0 || !runId) return {
		shard,
		shards,
		nonce: values.nonce ?? crypto.randomUUID(),
		timeoutMinutes
	};
	const attempt = Number(env.GITHUB_RUN_ATTEMPT ?? "1");
	const nonce = actionsNonce(env, runId, attempt, values.suite);
	return attempt > 1 ? {
		shard,
		shards,
		nonce,
		rerunOf: actionsNonce(env, runId, attempt - 1, values.suite),
		timeoutMinutes
	} : {
		shard,
		shards,
		nonce,
		timeoutMinutes
	};
}
/**
* The nonce that joins a GitHub Actions job's shards into one build: the run, the job and the
* suite. A job's matrix legs share `GITHUB_JOB` (Actions puts no matrix values in the
* environment), which is what shards need; two legs uploading the same suite as the same shard
* collide, and `shard_finalized` says to give each its own suite.
*
* A re-run keeps the run id, so from the second attempt on every shard uses a nonce with the
* attempt in it, all together: some shards joining the first attempt's build and the others a
* new one would leave the new build waiting for shards that went to the old one. The re-run
* names the previous attempt's nonce too (`rerun_of`), so shards whose jobs "Re-run failed jobs"
* didn't run are taken from that attempt's build.
*/
function actionsNonce(env, runId, attempt, suite) {
	return [
		runId,
		attempt > 1 ? String(attempt) : void 0,
		env.GITHUB_JOB || void 0,
		suite
	].filter((part) => part !== void 0).join(":");
}
/** Say where to find a build that carries on after the job stops waiting. */
function stillRunning(build, reviewUrl, minutes, failOnChanges, deps) {
	const line = `Build #${build.number} is still ${build.status} after ${minutes} minute(s), and carries on without this job: ${reviewUrl ?? `build ${build.id}`}`;
	if (failOnChanges) deps.err(`${line}\nerror: its result isn't known yet, so --fail-on-changes can't pass it`);
	else deps.out(line);
}
function summary(build) {
	const { unchanged, changed, added, removed } = build.counts;
	const detail = build.error ? `: ${build.error}` : "";
	return `${build.mode === "subset" ? "Subset build" : "Build"} #${build.number} ${build.status}${detail} (${changed} changed, ${added} added, ${removed} removed, ${unchanged} unchanged)`;
}
/** One line per changed screenshot: how many pixels changed, where, or why it wasn't compared. */
function changeLines(results) {
	return changedEntries(results).map((entry) => {
		if (entry.error) return `  ! ${entry.name}: not compared (${entry.error})`;
		const pixels = (entry.changed_pixels ?? 0).toLocaleString("en-US");
		const percent = ((entry.changed_ratio ?? 0) * 100).toFixed(2);
		const regions = entry.region_count ?? entry.regions?.length ?? 0;
		const outlineCount = entry.region_count === null ? "" : ` in ${regions} region${regions === 1 ? "" : "s"}`;
		const size = entry.size_changed ? ", size changed" : "";
		return `  ~ ${entry.name}: ${pixels} px changed (${percent}%)${outlineCount}${size}`;
	});
}
function changedEntries(results) {
	return results.entries.filter((entry) => entry.status === "changed");
}
/**
* Where to review the build, then its summary and what changed in each changed screenshot. A
* build still waiting for shards is said out loud: if one never uploads, the build never
* completes, and nothing else says. Returns the changed screenshots, when there were any.
*/
async function report(client, build, reviewUrl, deps) {
	deps.out(reviewUrl ? `Review: ${reviewUrl}` : `Build ID: ${build.id}`);
	const coverage = subsetCoverage(build);
	if (coverage) deps.out(coverage);
	deps.out(summary(build));
	const inherited = build.rerun?.inherited_shards ?? [];
	if (inherited.length) deps.out(`Reused ${shardList(inherited)} from build #${build.rerun?.build_number}, the previous attempt`);
	if (build.status === "pending") deps.err(waitingFor(build, deps.env.GITHUB_RUN_ATTEMPT));
	if (build.error === "mass_removal") {
		deps.err(removalWarning(build.counts));
		if (!client) return void 0;
		try {
			const page = await client.screenshots(build.id, {
				status: ["removed"],
				limit: 10
			});
			for (const entry of page.entries) deps.out(`  - ${entry.name}`);
		} catch (error) {
			deps.err(`Could not list removed screenshots: ${error.message}`);
		}
		return;
	}
	if (!client || build.counts.changed === 0) return void 0;
	const results = await client.results(build.id);
	for (const line of changeLines(results)) deps.out(line);
	return changedEntries(results);
}
/** Which shards a pending build still waits for, and what completes it. */
function waitingFor(build, attempt) {
	const missing = Array.from({ length: build.shards }, (_, i) => i).filter((i) => !build.shards_finalized.includes(i));
	return `warning: build #${build.number} is waiting for shard ${missing.join(", ")} (of 0 to ${build.shards - 1}); it completes when they upload, and the last shard to upload reports the result.${rerunAdvice(build, attempt)}`;
}
/** What a pending re-run does about its missing shards. */
function rerunAdvice(build, attempt) {
	const rerun = build.rerun;
	if (rerun?.settles_at) return ` This is a re-run: shards whose jobs haven't uploaded by ${new Date(rerun.settles_at).toISOString().slice(11, 19)} UTC are reused from build #${rerun.build_number} of the previous attempt.`;
	if (rerun?.refused) return ` This re-run can't reuse the previous attempt's shards (${rerun.refused}): re-run all jobs.`;
	return attempt && attempt !== "1" ? " A re-run starts a new build: re-run every shard's job." : "";
}
function exitCode(build, failOnChanges) {
	if ([
		"failed",
		"expired",
		"rejected"
	].includes(build.status)) return 1;
	if (failOnChanges && build.status === "changes_requested") return 1;
	return 0;
}
// src/fork-preview.ts
const contextSchema = ForkPreviewRequestSchema.omit({
	artifact: true,
	proof: true
});
async function forkContext(inputs, deps) {
	const { env, readText } = deps;
	const pull = await pullRequestHead(env, readText);
	return contextSchema.parse({
		repository: env.GITHUB_REPOSITORY,
		run: Number(env.GITHUB_RUN_ID),
		attempt: Number(env.GITHUB_RUN_ATTEMPT),
		pr: pull?.pr,
		suite: inputs.suite,
		head: pull?.head_sha
	});
}
async function prepareForkProof(inputs, deps) {
	const { env, readText } = deps;
	if (env.GITHUB_EVENT_NAME !== "pull_request" || env.GITHUB_ACTOR === "dependabot[bot]" || !await fromFork(env, readText)) return null;
	const context = await forkContext(inputs, deps);
	const secret = Buffer.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32))).toString("hex");
	return {
		secret,
		name: await forkProofName({
			...context,
			proof: secret
		})
	};
}
/** GitHub can finish the upload before its public REST API sees the marker. */
async function waitForForkMarker(repository, id, deps) {
	const url = `https://api.github.com/repos/${repository}/actions/artifacts/${id}`;
	for (const delay of [
		250,
		500,
		1e3,
		2e3,
		0
	]) {
		const response = await deps.fetch(url, {
			headers: { accept: "application/vnd.github+json" },
			signal: AbortSignal.timeout(2e3),
			redirect: "error"
		}).catch(() => null);
		await response?.body?.cancel();
		if (response?.status !== 404) return;
		if (delay === 0) throw new Error("GitHub has not published the proof marker yet. Rerun the job to try again.");
		await deps.sleep(delay);
	}
}
async function authorizeForkPreview(inputs, deps, proof) {
	const body = ForkPreviewRequestSchema.parse({
		...await forkContext(inputs, deps),
		...proof
	});
	deps.log(`::add-mask::${body.proof}`);
	await waitForForkMarker(body.repository, body.artifact, deps);
	const client = new ApiClient({
		baseUrl: inputs.apiUrl,
		fetch: deps.fetch,
		sleep: deps.sleep,
		sdk: deps.sdk
	});
	let retryAfter = 1e3;
	while (true) try {
		const receipt = ForkPreviewReceiptSchema.safeParse(await client.call("builds.forkPreview.authorize", { body }));
		if (!receipt.success) throw new Error("Invalid fork preview credential.");
		const { token } = receipt.data;
		deps.log(`::add-mask::${token}`);
		return { token };
	} catch (error) {
		if (error instanceof ApiError && error.code === "fork_previews_off") return { skip: "Visualtests skipped the upload because fork PR previews are off for this repository." };
		if (!(error instanceof ApiError) || error.code !== "fork_proof_pending" || retryAfter > 4e3) throw error;
		await deps.sleep(retryAfter);
		retryAfter *= 2;
	}
}
// src/inputs.ts
/** An input's value, trimmed, or "" when it isn't set. */
function input(env, name) {
	return (env[`INPUT_${name.replace(/ /g, "_").toUpperCase()}`] ?? "").trim();
}
const TRUE = [
	"true",
	"True",
	"TRUE"
];
const FALSE = [
	"false",
	"False",
	"FALSE",
	""
];
/** The inputs, or what's wrong with them. Defaults match action.yml's, for a runner that sends none. */
function readInputs(env) {
	const suite = input(env, "suite");
	if (!suite) return "`suite` is required: the name of this set of screenshots, such as `pages` or `components`";
	const enabled = /* @__PURE__ */ new Set();
	for (const name of [
		"fail-on-changes",
		"subset",
		"allow-removals",
		"require-sidecars",
		"share-rerun"
	]) {
		const raw = input(env, name);
		if (TRUE.includes(raw)) enabled.add(name);
		else if (!FALSE.includes(raw)) return `\`${name}\` must be true or false`;
	}
	const shard = parseShard(input(env, "shard"));
	if (typeof shard === "string") return shard;
	let apiUrl;
	try {
		apiUrl = apiOrigin(input(env, "api-url"), env.VISUALTESTS_API);
	} catch (error) {
		return `api-url: ${error.message}`;
	}
	const nonce = input(env, "nonce");
	return {
		suite,
		path: input(env, "path") || "test-results",
		failOnChanges: enabled.has("fail-on-changes"),
		subset: enabled.has("subset"),
		allowRemovals: enabled.has("allow-removals"),
		requireSidecars: enabled.has("require-sidecars"),
		shareRerun: enabled.has("share-rerun"),
		...shard && { shard },
		...nonce && { nonce },
		timeout: input(env, "timeout") || "10",
		workingDirectory: input(env, "working-directory") || ".",
		apiUrl
	};
}
/** Playwright's `--shard=i/n` (1-based) as the CLI's shard index (0-based) and count. */
function parseShard(raw) {
	if (!raw) return void 0;
	const match = raw.match(/^(\d+)\s*\/\s*(\d+)$/);
	const index = Number(match?.[1]);
	const total = Number(match?.[2]);
	if (!match || index < 1 || index > total) return `\`shard\` is this job's shard as Playwright writes it, from 1/n to n/n (such as \`\${{ matrix.shard }}/\${{ strategy.job-total }}\`), not ${raw}`;
	return {
		index: index - 1,
		total
	};
}
/** The options `visualtests upload` gets: the same command, run in this process. */
function uploadValues(inputs) {
	return {
		suite: inputs.suite,
		api: inputs.apiUrl,
		timeout: inputs.timeout,
		"fail-on-changes": inputs.failOnChanges,
		subset: inputs.subset,
		"allow-removals": inputs.allowRemovals,
		"require-sidecars": inputs.requireSidecars,
		"share-rerun": inputs.shareRerun,
		...inputs.shard && {
			shard: String(inputs.shard.index),
			shards: String(inputs.shard.total)
		},
		...inputs.nonce && { nonce: inputs.nonce }
	};
}
// src/report.ts
/** The step's outputs. With no build (nothing was uploaded), `status` is `error` and the rest empty. */
function outputsOf(outcome) {
	const { build } = outcome;
	return {
		"build-url": outcome.reviewUrl ?? "",
		"build-id": build?.id ?? "",
		"build-number": build ? String(build.number) : "",
		status: build?.status ?? "error",
		changed: build ? String(build.counts.changed) : "",
		added: build ? String(build.counts.added) : "",
		removed: build ? String(build.counts.removed) : "",
		unchanged: build ? String(build.counts.unchanged) : ""
	};
}
/**
* Outputs in the `GITHUB_OUTPUT` file's format: `name<<delimiter`, the value, the delimiter. The
* delimiter is random, so no value can end it early.
*/
function outputFile(outputs, delimiter) {
	return Object.entries(outputs).map(([name, value]) => `${name}<<${delimiter}\n${value}\n${delimiter}\n`).join("");
}
const HEADLINES = {
	passed: "No visual changes",
	accepted: "Accepted",
	changes_requested: "Changes to review",
	rejected: "Changes rejected",
	failed: "Build failed",
	expired: "Build expired",
	superseded: "Superseded by a re-run",
	pending: "Waiting for other shards",
	uploaded: "Still comparing",
	diffing: "Still comparing",
	completing: "Still comparing"
};
/** The job summary: what happened, the counts, and the link to the review. GitHub-flavoured Markdown. */
function jobSummary(suite, outcome, minutes) {
	const lines = [`### visualtests: ${markdownText(suite)}`, ""];
	const { build } = outcome;
	if (!build) {
		lines.push("**Nothing was uploaded.**", "", fenced(outcome.error ?? "The upload stopped."));
		return `${lines.join("\n")}\n`;
	}
	const headline = outcome.error ? "Stopped by an error" : HEADLINES[build.status];
	const error = build.error ? `: ${markdownText(build.error)}` : "";
	lines.push(`**${headline}**${error} (build #${build.number})`, "");
	const coverage = subsetCoverage(build);
	if (coverage) lines.push(coverage, "");
	const { changed, added, removed, unchanged } = build.counts;
	if (outcome.timedOut) lines.push("Screenshot counts are still pending.", "");
	else lines.push("| Changed | Added | Removed | Unchanged |", "| ---: | ---: | ---: | ---: |", `| ${changed} | ${added} | ${removed} | ${unchanged} |`, "");
	if (build.reference_reason) lines.push(markdownText(referenceExplanation(build.suite, build.reference_reason)), "");
	const note = outcome.error ? null : statusNote(build.status, outcome.timedOut === true, minutes);
	if (note) lines.push(note, "");
	if (outcome.reviewUrl) {
		const label = changed > 0 && build.status === "changes_requested" ? "Review the changes" : "Open the build";
		lines.push(`[${label}](${outcome.reviewUrl})`, "");
	}
	const changes = outcome.changes ?? [];
	if (changes.length) {
		lines.push("Changed screenshots:", "");
		for (const entry of changes.slice(0, 10)) lines.push(`- ${changeLine(entry)}`);
		if (changes.length > 10) lines.push(`- and ${changes.length - 10} more`);
		lines.push("");
	}
	if (outcome.error) lines.push(fenced(outcome.error), "");
	return `${lines.join("\n").trimEnd()}\n`;
}
function statusNote(status, timedOut, minutes) {
	if (timedOut) return `Still comparing after ${minutes} minute(s). The build carries on; its check reports the result.`;
	if (status === "pending") return "This shard is uploaded. The last shard to upload reports the result.";
	return null;
}
function changeLine(entry) {
	const name = `\`${entry.name.replace(/`/g, "'")}\``;
	if (entry.error) return `${name}: not compared (${markdownText(entry.error)})`;
	return `${name}: ${((entry.changed_ratio ?? 0) * 100).toFixed(2)}% of pixels${entry.size_changed ? ", size changed" : ""}`;
}
/** Text in Markdown that can't open a tag, a link or emphasis. */
function markdownText(text) {
	return text.replace(/[\\`*_[\]<>|]/g, (char) => `\\${char}`);
}
function fenced(text) {
	return `\`\`\`text\n${text.replace(/```/g, "'''")}\n\`\`\``;
}
/** Why the step fails, for the annotation: only for exit code 1, a build that failed or needs review. */
function failureMessage(outcome) {
	const build = outcome.build;
	const where = outcome.reviewUrl ? ` Review: ${outcome.reviewUrl}` : "";
	return `${HEADLINES[build.status]}. ${summary(build)}.${where}`;
}
/**
* A workflow command (`::error::`, `::warning::`), which the log shows as an annotation. Its
* message is escaped as the runner expects, so newlines survive and `::` can't start another.
*/
function command(name, message) {
	return `::${name} title=visualtests::${message.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A")}`;
}
/** A line the CLI wrote to stderr, as an annotation: its warnings as warnings, the rest as errors. */
function annotate(line) {
	return line.startsWith("warning: ") ? command("warning", line.slice(9)) : command("error", line.replace(/^error: /, ""));
}
const NO_OIDC = `This job can't get a GitHub OIDC token, which is how visualtests knows the upload comes from this repository. Give the job (or the whole workflow) these permissions:

permissions:
  contents: read
  id-token: write

Setting \`permissions:\` replaces the defaults, so keep \`contents: read\` for actions/checkout.`;
const FORK = `This job is running on a fork pull request without upload credentials. Use the visualtests-dev/action/fork-preview action and enable fork PR uploads in the upstream repository's Visualtests settings.`;
const DEPENDABOT = `This run was started by Dependabot, whose runs GitHub treats like a fork's pull request: no OIDC token and no secrets, so it can't upload to visualtests. To skip the upload for Dependabot only, use this as the step's condition:

if: \${{ !cancelled() && github.actor != 'dependabot[bot]' }}`;
/** Why this job can't upload, or null when it can (an OIDC token is on offer, or a token is set). */
async function preflight(env, readText) {
	if (env.VISUALTESTS_TOKEN) return null;
	if (env.ACTIONS_ID_TOKEN_REQUEST_URL && env.ACTIONS_ID_TOKEN_REQUEST_TOKEN) return null;
	if (env.GITHUB_ACTOR === "dependabot[bot]") return DEPENDABOT;
	if (await fromFork(env, readText)) return FORK;
	return NO_OIDC;
}
// src/run.ts
/** Runs the action; the process's exit code: 0, or 1 when the step fails. */
async function runAction(deps, capture, proof) {
	const { env } = deps;
	const inputs = readInputs(env);
	const report = async (outcome) => {
		if (env.GITHUB_OUTPUT) await deps.appendFile(env.GITHUB_OUTPUT, outputFile(outputsOf(outcome), deps.delimiter()));
		if (env.GITHUB_STEP_SUMMARY) {
			const [suite, timeout] = typeof inputs === "string" ? [input(env, "suite"), ""] : [inputs.suite, inputs.timeout];
			await deps.appendFile(env.GITHUB_STEP_SUMMARY, jobSummary(suite || "upload", outcome, timeout));
		}
	};
	const fail = async (message) => {
		deps.log(command("error", message));
		await report({
			code: 2,
			error: message
		});
		return 1;
	};
	if (typeof inputs === "string") return fail(inputs);
	let fork;
	try {
		if (proof) fork = await authorizeForkPreview(inputs, deps, await proof());
	} catch (error) {
		return fail(error.message);
	}
	if (fork?.skip) {
		deps.log(fork.skip);
		return 0;
	}
	const blocked = fork ? null : await preflight(env, deps.readText);
	if (blocked) return fail(blocked);
	try {
		deps.chdir(inputs.workingDirectory);
	} catch (error) {
		return fail(`\`working-directory\` ${inputs.workingDirectory}: ${error.message}`);
	}
	let path = inputs.path;
	if (capture) try {
		path = await capture();
	} catch (error) {
		return fail(error.message);
	}
	const outcome = await uploadCommand(path, {
		...uploadValues(inputs),
		...fork && {
			subset: true,
			"fail-on-changes": false
		}
	}, {
		...deps,
		forkPreviewToken: fork?.token ?? void 0,
		out: deps.log,
		err: (line) => deps.log(annotate(line))
	});
	await report(outcome);
	if (outcome.code === 1) deps.log(command("error", failureMessage(outcome)));
	return outcome.code === 0 ? 0 : 1;
}
// src/runtime.ts
const exec = promisify(execFile);
function actionDeps() {
	return {
		env: process.env,
		fetch,
		sleep: (ms) => setTimeout$1(ms),
		sdk: sdkHeaders("@visualtests/action", "0.0.0-build.c4fdad0d00c6641d92dd6a1447cfd82dfe491300", ` (node ${process.versions.node}; ${process.platform})`),
		run: async (command, args) => (await exec(command, [...args])).stdout.trim(),
		readText: (path) => readFile(path, "utf8"),
		log: (line) => console.log(line),
		appendFile: (path, text) => appendFile(path, text, "utf8"),
		chdir: (dir) => process.chdir(dir),
		delimiter: () => `visualtests_${crypto.randomUUID()}`
	};
}
// src/fork-main.ts
const deps = actionDeps();
const { env } = deps;
if (process.argv[2] === "prepare") try {
	const inputs = readInputs(env);
	if (typeof inputs === "string") throw new Error(inputs);
	const proof = await prepareForkProof(inputs, deps);
	if (proof) {
		const root = await mkdtemp(join(tmpdir(), "visualtests-proof-"));
		const marker = join(root, "marker");
		const secret = join(root, "secret");
		await writeFile(marker, "Visualtests fork preview authorization\n");
		await writeFile(secret, proof.secret, { mode: 384 });
		await deps.appendFile(env.GITHUB_OUTPUT, `name=${proof.name}\nmarker=${marker}\nsecret=${secret}\n`);
	}
} catch (error) {
	deps.log(command("error", error.message));
	process.exitCode = 1;
}
else process.exitCode = await runAction(deps, void 0, async () => {
	const path = env.FORK_PROOF_FILE;
	try {
		return {
			proof: await readFile(path, "utf8"),
			artifact: Number(env.FORK_PROOF_ARTIFACT)
		};
	} finally {
		await rm(path, { force: true });
	}
});
export {};
