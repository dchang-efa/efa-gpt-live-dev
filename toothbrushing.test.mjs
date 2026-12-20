import assert from "node:assert/strict";
import test from "node:test";
import { brushingInstructions, brushingPurpose, brushingVoicePurpose } from "./toothbrushing.mjs";

test("brush sessions isolate video and device observations in every language", () => {
  assert.equal(brushingPurpose, "toothbrushing-v1");
  assert.equal(brushingVoicePurpose, "toothbrushing-voice-v1");
  for (const [lang, name] of [["es", "Spanish"], ["zh-Hant", "Mandarin Chinese"], ["unknown", "English"]]) {
    for (const voice of [true, false]) {
      const role = brushingInstructions(lang, voice);
      assert.equal(role.includes("TOOTHBRUSH_OBSERVATION_V1"), voice);
      assert.equal(role.includes("help frame"), !voice);
      assert.doesNotMatch(role, /handwashing|faucet/);
      for (const str of [name, "bleeding", "reassurance-seeking", "Only initiate", "extra time"]) assert.ok(role.includes(str));
    }
  }
});
