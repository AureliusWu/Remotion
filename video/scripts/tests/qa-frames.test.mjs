import assert from "node:assert/strict";
import { test } from "node:test";
import { selectQaFrames } from "../lib/qa-frames.mjs";

test("defaults retain both endpoints and the midpoint without redrawing", () => {
  assert.deepEqual(selectQaFrames(undefined, 180), [0, 90, 179]);
  assert.deepEqual(selectQaFrames(undefined, 2), [0, 1]);
  assert.deepEqual(selectQaFrames(undefined, 1), [0]);
});

test("repeated frame numbers render once in first-request order", () => {
  assert.deepEqual(selectQaFrames("5, 2,5,02,0", 6), [5, 2, 0]);
});

test("an empty or invalid frame cannot turn into an extra frame zero", () => {
  for (const list of [
    "",
    " ",
    "1,,2",
    "1, ",
    ",1",
    "1,1.5",
    "1,-1",
    "0,6",
    "a",
  ]) {
    assert.throws(() => selectQaFrames(list, 6), /Invalid QA frame/);
  }
});

test("the expected timeline must contain a positive whole number of frames", () => {
  for (const duration of [0, -1, 3.5, Infinity, NaN]) {
    assert.throws(() => selectQaFrames(undefined, duration), /whole number/);
  }
});
