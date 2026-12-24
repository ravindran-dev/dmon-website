import test from "node:test"; import assert from "node:assert/strict";
import { problems, recommended, visible } from "../lib/release-rules.mjs";
const mk = (o = {}) => ({ version: "1.0.0", channel: "stable", status: "published", publishedAt: "2027-01-01", artifacts: [{ kind: "iso", filename: "a.iso", url: "https://downloads.sourceforge.net/x/a.iso", bytes: 2e9, sha256: "a".repeat(64) }], ...o });
test("a good release passes", () => assert.deepEqual(problems(mk()), []));
test("stable wins over a newer preview", () => assert.equal(recommended([mk(), mk({ version: "1.1.0-preview.1", channel: "preview", publishedAt: "2027-02-01" })]).version, "1.0.0"));
test("newest preview when there is no stable", () => assert.equal(recommended([mk({ channel: "preview", version: "0.2.0" }), mk({ channel: "preview", version: "0.10.0", publishedAt: "2027-03-01" })]).version, "0.10.0"));
test("withdrawn, superseded, draft and missing are never offered", () => { for (const status of ["withdrawn", "superseded", "draft"]) assert.equal(recommended([mk({ status })]), null); assert.equal(recommended([]), null); });
test("malformed data is rejected", () => {
  const a = mk().artifacts[0];
  for (const bad of [mk({ version: "x" }), mk({ artifacts: [] }), mk({ artifacts: [{ ...a, sha256: "zz" }] }), mk({ artifacts: [{ ...a, url: "http://evil.test/a.iso" }] }), mk({ artifacts: [{ ...a, bytes: 0 }] }), null]) { assert.ok(problems(bad).length); assert.equal(recommended([bad]), null); }
});
test("drafts are hidden from the release list", () => assert.equal(visible([mk({ status: "draft" })]).length, 0));
