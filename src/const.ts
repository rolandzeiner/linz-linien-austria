// Must match CARD_VERSION in custom_components/linz_linien_austria/const.py
// byte-for-byte; tests/test_card_version.py enforces it in CI. On drift the
// WS probe (`linz_linien_austria/card_version`) reports a version different
// from this literal and the card shows its version banner, which a reload
// can't clear, since it re-serves the same JS; the banner then switches to
// its stuck-state message (see version-banner.ts).
//
// Bump both in the same commit. Every version marker in the repo carries the
// same clean version — pre-releases reuse the eventual release's number and are
// distinguished by the GitHub --prerelease flag, not by a suffix here.
export const CARD_VERSION = "1.3.1";
