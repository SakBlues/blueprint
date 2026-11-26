import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { runCli } from "../src/adapters/cli.js";

function createMemoryIo() {
  const out: string[] = [];
  const err: string[] = [];
  return {
    io: {
      stdout: (line: string) => out.push(line),
      stderr: (line: string) => err.push(line),
    },
    out,
    err,
  };
}

describe("runCli", () => {
  it("writes normalized name to stdout and exits 0", () => {
    const { io, out, err } = createMemoryIo();
    const exitCode = runCli(["Blueprint_Core"], io);

    assert.equal(exitCode, 0);
    assert.deepEqual(out, ["blueprint-core"]);
    assert.deepEqual(err, []);
  });

  it("writes usage to stderr and exits 1 when argument is missing", () => {
    const { io, out, err } = createMemoryIo();
    const exitCode = runCli([], io);

    assert.equal(exitCode, 1);
    assert.deepEqual(out, []);
    assert.equal(err.length, 1);
    assert.match(err[0] ?? "", /Usage:/);
  });

  it("writes structured error to stderr and exits 1 on invalid name", () => {
    const { io, out, err } = createMemoryIo();
    const exitCode = runCli(["bad/name"], io);

    assert.equal(exitCode, 1);
    assert.deepEqual(out, []);
    assert.equal(err.length, 1);
    assert.match(err[0] ?? "", /^\[INVALID_FORMAT\]/);
  });
});
