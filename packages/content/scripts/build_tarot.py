"""Build data/tarot.json from the research pack (A.E. Waite 1910 text) with fixes found by checking
against Wikisource's 'The Illustrated Key to the Tarot' (Waite, public domain). Run with python3 -I."""
import json, sys
src, out = sys.argv[1], sys.argv[2]
cards = json.load(open(src))["cards"]
FIX = {
    ("ar08", "reversed"): ("abuse if power", "abuse of power"),
    ("ar20", "upright"): ("total loss though lawsuit", "total loss through lawsuit"),
    ("pe07", "upright"): ("altercation, quarrels--", "altercation, quarrel--"),
}
rows = []
for c in cards:
    up, rev = c["meaning_upright_waite_1910"], c["meaning_reversed_waite_1910"]
    if c["id"] == "cu05":  # card description had leaked into the meaning
        up = up.split("Divanatory Meanings: ", 1)[1]
    for (cid, f), (a, b) in FIX.items():
        if cid == c["id"]:
            if f == "upright": assert a in up; up = up.replace(a, b)
            else: assert a in rev; rev = rev.replace(a, b)
    rows.append({"id": c["id"], "name": c["name"], "arcana": c["arcana"], "suit": c["suit"],
                 "value": c["value"], "upright": up, "reversed": rev})
json.dump({"source": "A. E. Waite, The Pictorial Key to the Tarot (1910), public domain", "cards": rows},
          open(out, "w"), indent=2, ensure_ascii=False)
print(len(rows))
