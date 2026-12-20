import assert from "node:assert/strict";
import test from "node:test";
import { handwashingInstructions } from "./handwashing.mjs";
import { handwashingVoicePurpose, voiceOfferError } from "./handwashingVoice.mjs";

const audio = "m=audio 9 UDP/TLS/RTP/SAVPF 111\r\n";
const data = "m=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\n";
test("voice requires audio and data only, including in the answer", () => {
  assert.equal(handwashingVoicePurpose, "handwashing-voice-v1");
  assert.equal(voiceOfferError(audio + data), undefined);
  for (const sdp of [undefined, audio, data, audio + audio + data,
    audio + data + "m=video 0 RTP/AVP 96", audio.replace("9", "0") + data]) {
    assert.ok(voiceOfferError(sdp));
  }
});

test("voice uses device observations and preserves handwash boundaries", () => {
  for (const lang of ["en", "es", "zh-Hant"]) {
    const voice = handwashingInstructions(lang, true);
    assert.equal(voice.split("\n")[1], handwashingInstructions(lang).split("\n")[1]);
    for (const text of ["Video stays on the device", "HANDWASH_OBSERVATION_V1",
      "fresh tracking check", "routine reassurance-seeking", "ambiguous risk, delegate",
      "Only initiate a stopping tip when the app offers it"]) assert.ok(voice.includes(text), text);
    assert.doesNotMatch(voice, /view is persistently blocked|text in the camera/);
    assert.doesNotMatch(handwashingInstructions(lang), /HANDWASH_OBSERVATION_V1/);
  }
});
