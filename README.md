# visualtests-fork-preview-pilot
Sandbox for Visualtests fork pull request previews

## Staging canary

The staging workflow seeds two baseline suites on main. The raw upload suite generates two PNGs.
The Ladle suite captures two badge stories. Both use the same color fixture.

Change only the ready badge color on the fork branch. Expect one changed and one unchanged
screenshot per suite. Staging should post a neutral preview check for each suite and update the
same upstream PR comment when the fork gets a new commit.
