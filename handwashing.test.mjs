import assert from "node:assert/strict";
import test from "node:test";
import { handwashingInstructions, handwashingPurpose } from "./handwashing.mjs";

test("the handwashing role handles routine reassurance locally and defers ambiguous risk", () => {
  assert.equal(handwashingPurpose, "handwashing-v2");
  const instructions = handwashingInstructions("en");
  assert.match(instructions, /routine reassurance-seeking.*directly/);
  assert.match(instructions, /ambiguous risk, delegate/);
  assert.match(instructions, /Never delegate from video alone/);
  assert.match(instructions, /During preparation/);
  assert.match(instructions, /During the countdown/);
  assert.match(instructions, /After the alarm/);
});

test("only supported language names are interpolated into the handwashing role", () => {
  assert.match(handwashingInstructions("es"), /Use Spanish/);
  assert.match(handwashingInstructions("zh-Hant"), /Use Mandarin Chinese/);
  assert.equal(handwashingInstructions("en"), handwashingInstructions("unexpected input"));
});

test("prohibits open-ended pacing even when quoted or supplied as a tip", () => {
  for (const language of ["en", "es", "zh-Hant"]) {
    const instructions = handwashingInstructions(language);
    assert.match(instructions, /all three phases and all languages/);
    assert.match(instructions, /Never say, quote or paraphrase "take your time"/);
    assert.match(instructions, /"no rush"/);
    assert.match(instructions, /"tómate tu tiempo"/);
    assert.match(instructions, /"慢慢來"/);
    assert.match(instructions, /even when asked to repeat it/);
    assert.match(instructions, /After the alarm, direct them to the assigned stopping strategy/);
  }
});
