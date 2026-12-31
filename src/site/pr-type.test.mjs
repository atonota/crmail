import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const workflow = new URL(
  "../../.github/workflows/tur-denetimi.yml",
  import.meta.url,
);

test("PR type checks use the same pinned workflow and checker", () => {
  const text = readFileSync(workflow, "utf8");
  const calls = [...text.matchAll(/^ +uses: (\S+)$/gm)].map(
    (match) => match[1],
  );
  const ref = text.match(/^ +metaops-ref: ([a-f0-9]{40})$/m)?.[1];
  assert.ok(ref);
  assert.deepEqual(calls, [
    `atonota/metaops/.github/workflows/tur-denetimi.yml@${ref}`,
  ]);
});

test("PR type checks never execute contributions or run on title edits", () => {
  const text = readFileSync(workflow, "utf8")
    .split("\n")
    .filter((line) => !line.trimStart().startsWith("#"))
    .join("\n");
  assert.match(
    text,
    /^on:\n  pull_request:\n    types: \[opened, reopened, synchronize\]$/m,
  );
  assert.doesNotMatch(
    text,
    /pull_request_target|steps:|run:|secrets:|write-all/,
  );
  assert.match(text, /^permissions: \{\}$/m);
  assert.deepEqual(
    [...text.matchAll(/^ +([\w-]+): write$/gm)].map((match) => match[1]).sort(),
    ["issues", "pull-requests"],
  );
});
