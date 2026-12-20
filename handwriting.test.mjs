import assert from "node:assert/strict";
import test from "node:test";
import { handwritingInstructions, handwritingPurpose } from "./handwriting.mjs";

test("writing scope, uncertainty, completion and safety", () => {
  assert.equal(handwritingPurpose, "handwriting-v2");
  for (const [locale, name] of [["en", "English"], ["es", "Spanish"], ["zh-Hant", "Mandarin Chinese"]]) {
    const prompt = handwritingInstructions(locale);
    for (const phrase of [name, "Never infer intention", "WRITING_STARTED", "WRITING_PLAN_V1",
      "Only the client reports completion", "ambiguous real-world risk", "never ends this step", "Let them interrupt", "Never delegate from video alone"]) {
      assert.ok(prompt.includes(phrase), phrase);
    }
  }
  assert.equal(handwritingInstructions("unexpected"), handwritingInstructions("en"));
});
