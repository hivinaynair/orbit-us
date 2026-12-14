# @repo/content

- `HELPLINES`: 10 Indian helplines checked on official sites (date in `HELPLINES_CHECKED_ON`).
  Re-check before each release.
- `TAROT`: 78 Rider-Waite-Smith cards with Waite's 1910 meanings (public domain), checked against
  Wikisource; `dailyCard(key)` is deterministic so a reading never flips on refresh. Waite's text is
  grim and archaic: write modern copy on top. Western lens only.
- Numerology: Chaldean default, Pythagorean option, with one plain line each. Reflection prompt only.
- `WESTERN_SIGNS`, `westernPair()`: tropical signs and all 144 pair themes, labelled as tradition.
- `SCENARIOS`: five practise scenarios with research-based coaching moves.

Rebuild tarot data: `python3 -I scripts/build_tarot.py <research>/tarot_cards_rws.json data/tarot.json`.
