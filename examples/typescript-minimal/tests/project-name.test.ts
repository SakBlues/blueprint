import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { normalizeProjectName } from "../src/core/project-name.js";

describe("normalizeProjectName", () => {
  it("normalizes casing, spaces, and underscores into kebab-case", () => {
    const result = normalizeProjectName("  My_New   Project 01 ");
    assert.deepEqual(result, { ok: true, value: "my-new-project-01" });
  });

  it("is deterministic for identical inputs", () => {
    const first = normalizeProjectName("My_Demo_App");
    const second = normalizeProjectName("My_Demo_App");
    assert.deepEqual(first, second);
  });

  it("rejects empty or whitespace-only input", () => {
    const result = normalizeProjectName("   ");
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.error.code, "EMPTY");
    }
  });

  it("rejects names exceeding maximum length", () => {
    const result = normalizeProjectName("a".repeat(49));
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.error.code, "TOO_LONG");
    }
  });

  it("rejects unsupported characters and leading/trailing hyphens", () => {
    for (const bad of ["-leading", "trailing-", "bad/name", "中文名称"]) {
      const result = normalizeProjectName(bad);
      assert.equal(result.ok, false);
      if (!result.ok) {
        assert.equal(result.error.code, "INVALID_FORMAT");
      }
    }
  });
});
