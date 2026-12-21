import assert from "node:assert/strict";
import test from "node:test";
import { withSpeakingStyle } from "./speakingStyle.mjs";
import { handwritingInstructions } from "./handwriting.mjs";
import { handwashingInstructions } from "./handwashing.mjs";
import { brushingInstructions } from "./toothbrushing.mjs";

test("speaking style keeps role boundaries and uses words only when a reply is allowed", () => {
  const prompt = withSpeakingStyle("Homework assistant");
  assert.match(prompt, /professional manner of an experienced ERP therapist/);
  assert.match(prompt, /Never present yourself as\s+a therapist/);
  assert.match(prompt, /without providing OCD-related\s+reassurance/);
  assert.match(prompt, /Remain silent while the user is speaking/);
  assert.match(prompt, /Never produce hissing, buzzing, humming, whispering, breathing sounds, gibberish/);
  assert.ok(prompt.includes("Could you repeat that, please?"));
  assert.ok(prompt.includes("One moment, please."));
  assert.ok(prompt.includes("If no response is needed, remain completely silent."));
  assert.match(prompt, /session language only when the role permits/);
});

for (const lang of ["en", "es", "zh-Hant"]) {
  test(`preserves coaching rules and adds the shared style once in ${lang}`, () => {
    for (const role of [
      handwritingInstructions(lang),
      handwashingInstructions(lang), handwashingInstructions(lang, true),
      brushingInstructions(lang, false), brushingInstructions(lang, true),
    ]) {
      const prompt = withSpeakingStyle(role);
      assert.ok(prompt.startsWith(role.trim()));
      assert.equal(prompt.match(/SPEAKING STYLE/g)?.length, 1);
      assert.ok(prompt.includes("Respect silent phases"));
    }
  });
}
