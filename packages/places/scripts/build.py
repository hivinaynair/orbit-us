"""Build packages/places/data/*.json from GeoNames (CC BY 4.0) via the geonamescache wheel.

Usage: python3 -I scripts/build.py <dir with geonamescache/data/cities500.json and countries.json>

GeoNames data dump 2025-26 snapshot as packaged by geonamescache 3.0.2 (PyPI). download.geonames.org
itself is blocked from the build container, and geonamescache ships the same cities500/cities15000
tables with alternate names.
"""

import json
import re
import sys
import unicodedata
from pathlib import Path

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / "data"

# GeoNames admin1 codes for India (checked by largest towns per code, see test/places.test.ts).
STATES = {
    "01": ("Andaman and Nicobar Islands", "अंडमान और निकोबार द्वीपसमूह"),
    "02": ("Andhra Pradesh", "आंध्र प्रदेश"),
    "03": ("Assam", "असम"),
    "05": ("Chandigarh", "चंडीगढ़"),
    "07": ("Delhi", "दिल्ली"),
    "09": ("Gujarat", "गुजरात"),
    "10": ("Haryana", "हरियाणा"),
    "11": ("Himachal Pradesh", "हिमाचल प्रदेश"),
    "12": ("Jammu and Kashmir", "जम्मू और कश्मीर"),
    "13": ("Kerala", "केरल"),
    "14": ("Lakshadweep", "लक्षद्वीप"),
    "16": ("Maharashtra", "महाराष्ट्र"),
    "17": ("Manipur", "मणिपुर"),
    "18": ("Meghalaya", "मेघालय"),
    "19": ("Karnataka", "कर्नाटक"),
    "20": ("Nagaland", "नागालैंड"),
    "21": ("Odisha", "ओडिशा"),
    "22": ("Puducherry", "पुदुच्चेरी"),
    "23": ("Punjab", "पंजाब"),
    "24": ("Rajasthan", "राजस्थान"),
    "25": ("Tamil Nadu", "तमिलनाडु"),
    "26": ("Tripura", "त्रिपुरा"),
    "28": ("West Bengal", "पश्चिम बंगाल"),
    "29": ("Sikkim", "सिक्किम"),
    "30": ("Arunachal Pradesh", "अरुणाचल प्रदेश"),
    "31": ("Mizoram", "मिज़ोरम"),
    "33": ("Goa", "गोवा"),
    "34": ("Bihar", "बिहार"),
    "35": ("Madhya Pradesh", "मध्य प्रदेश"),
    "36": ("Uttar Pradesh", "उत्तर प्रदेश"),
    "37": ("Chhattisgarh", "छत्तीसगढ़"),
    "38": ("Jharkhand", "झारखंड"),
    "39": ("Uttarakhand", "उत्तराखंड"),
    "40": ("Telangana", "तेलंगाना"),
    "41": ("Ladakh", "लद्दाख"),
    "52": ("Dadra and Nagar Haveli and Daman and Diu", "दादरा और नगर हवेली और दमन और दीव"),
}

# Old and common names people type, merged first into aliases. Keyed by (a current or old name
# GeoNames knows for the town, admin1 code); the most populous match in that state gets them.
EXTRA = {
    ("Mumbai", "16"): ["Bombay", "Bambai", "मुंबई", "बम्बई"],
    ("Chennai", "25"): ["Madras", "चेन्नई", "मद्रास"],
    ("Kolkata", "28"): ["Calcutta", "कोलकाता", "कलकत्ता"],
    ("Bengaluru", "19"): ["Bangalore", "बेंगलुरु", "बैंगलोर"],
    ("Pune", "16"): ["Poona", "पुणे"],
    ("Varanasi", "36"): ["Benares", "Banaras", "Kashi", "बनारस", "काशी", "वाराणसी"],
    ("Thiruvananthapuram", "13"): ["Trivandrum", "तिरुवनंतपुरम"],
    ("Kochi", "13"): ["Cochin", "Ernakulam", "कोच्चि"],
    ("Mysuru", "19"): ["Mysore", "मैसूर"],
    ("Mangaluru", "19"): ["Mangalore", "मंगलौर"],
    ("Kanpur", "36"): ["Cawnpore", "कानपुर"],
    ("Shimla", "11"): ["Simla", "शिमला"],
    ("Puducherry", "22"): ["Pondicherry", "Pondy", "पुदुच्चेरी"],
    ("Vadodara", "09"): ["Baroda", "वडोदरा", "बड़ौदा"],
    ("Gurugram", "10"): ["Gurgaon", "गुड़गांव", "गुरुग्राम"],
    ("Prayagraj", "36"): ["Allahabad", "Prayag", "प्रयागराज", "इलाहाबाद"],
    ("Hubballi", "19"): ["Hubli", "हुबली"],
    ("Belagavi", "19"): ["Belgaum", "बेलगाम"],
    ("Kozhikode", "13"): ["Calicut", "कोझिकोड"],
    ("Thrissur", "13"): ["Trichur", "त्रिशूर"],
    ("Tiruchirappalli", "25"): ["Trichy", "Trichinopoly", "तिरुचिरापल्ली"],
    ("Thoothukudi", "25"): ["Tuticorin", "तूतीकोरिन"],
    ("Visakhapatnam", "02"): ["Vizag", "Waltair", "विशाखापत्तनम"],
    ("Bhubaneswar", "21"): ["Bhubaneshwar", "भुवनेश्वर"],
    ("Gwalior", "35"): ["ग्वालियर"],
    ("Ahmedabad", "09"): ["Amdavad", "अहमदाबाद"],
    ("Jaipur", "24"): ["Pink City", "जयपुर"],
    ("Hyderabad", "40"): ["Bhagyanagar", "हैदराबाद"],
    ("Delhi", "07"): ["Dilli", "दिल्ली"],
    ("New Delhi", "07"): ["नई दिल्ली"],
    ("Lucknow", "36"): ["लखनऊ"],
    ("Patna", "34"): ["Patliputra", "पटना"],
    ("Indore", "35"): ["इंदौर"],
    ("Bhopal", "35"): ["भोपाल"],
    ("Nagpur", "16"): ["नागपुर"],
    ("Surat", "09"): ["सूरत"],
    ("Chandigarh", "05"): ["चंडीगढ़"],
    ("Guwahati", "03"): ["Gauhati", "गुवाहाटी"],
    ("Panaji", "33"): ["Panjim", "पणजी"],
    ("Gangtok", "29"): ["गंगटोक"],
    ("Dehradun", "39"): ["Dehra Dun", "देहरादून"],
    ("Amritsar", "23"): ["अमृतसर"],
    ("Ludhiana", "23"): ["लुधियाना"],
    ("Agra", "36"): ["आगरा"],
    ("Mathura", "36"): ["Muttra", "मथुरा"],
    ("Ujjain", "35"): ["Avantika", "उज्जैन"],
    ("Nashik", "16"): ["Nasik", "नासिक"],
    ("Thane", "16"): ["Thana", "ठाणे"],
    ("Srinagar", "12"): ["श्रीनगर"],
    ("Jammu", "12"): ["जम्मू"],
    ("Ranchi", "38"): ["रांची"],
    ("Raipur", "37"): ["रायपुर"],
    ("Madurai", "25"): ["मदुरै"],
    ("Coimbatore", "25"): ["Kovai", "कोयंबटूर"],
    ("Vijayawada", "02"): ["Bezawada", "विजयवाड़ा"],
}

SCRIPTS = [(0x0900, 0x0D7F)]  # Devanagari .. Malayalam (all Indic scripts)


def is_indic(s):
    return any(0x0900 <= ord(ch) <= 0x0D7F for ch in s)


def latin_ok(s):
    t = unicodedata.normalize("NFKD", s)
    t = "".join(c for c in t if not unicodedata.combining(c))
    return bool(re.fullmatch(r"[A-Za-z][A-Za-z .'\-()]{1,40}", t)) and not re.fullmatch(r"[A-Z]{3,4}", s)


def fold(s):
    t = unicodedata.normalize("NFKD", s)
    return "".join(c for c in t if not unicodedata.combining(c)).lower()


def similar(a, b):
    """Plausible spelling of the same name (not a foreign exonym): close by sequence ratio."""
    import difflib
    a = re.sub(r"[^a-z]", "", a)
    b = re.sub(r"[^a-z]", "", b)
    return len(a) >= 3 and difflib.SequenceMatcher(None, a, b).ratio() >= 0.75


def main():
    cities = json.load(open(SRC / "geonamescache/data/cities500.json"))
    extra_for = {}
    for (name, adm), al in EXTRA.items():
        cands = [c for c in cities.values() if c["countrycode"] == "IN" and c["admin1code"] == adm
                 and (fold(c["name"]) == fold(name) or fold(name) in {fold(x) for x in c["alternatenames"]})]
        if not cands:
            raise SystemExit(f"EXTRA: no GeoNames town for {name} ({adm})")
        exact = [c for c in cands if fold(c["name"]) == fold(name)]
        best = max(exact or cands, key=lambda c: c["population"])
        extra_for.setdefault(best["geonameid"], []).extend([name] + al if fold(best["name"]) != fold(name) else al)
    countries = {c["iso"]: c["name"] for c in json.load(open(SRC / "geonamescache/data/countries.json")).values()}
    india, world = [], []
    for c in cities.values():
        gid = c["geonameid"]
        if c["countrycode"] == "IN":
            st = STATES.get(c["admin1code"])
            if not st:
                continue
            seen = {fold(c["name"])}
            extra, indic, latin = list(extra_for.get(gid, [])), [], []
            for a in c["alternatenames"]:
                if not a or fold(a) in seen:
                    continue
                if is_indic(a):
                    indic.append(a)
                elif latin_ok(a) and similar(fold(a), fold(c["name"])):
                    latin.append(a)
                else:
                    continue
                seen.add(fold(a))
            aliases = []
            for a in extra + indic + latin:
                if a not in aliases and fold(a) != fold(c["name"]):
                    aliases.append(a)
            india.append([gid, c["name"], c["admin1code"], round(c["latitude"], 4), round(c["longitude"], 4),
                          c["population"], aliases[:16]])
        elif c["population"] >= 15000:
            world.append([gid, c["name"], c["countrycode"], round(c["latitude"], 4), round(c["longitude"], 4),
                          c["population"], c["timezone"]])
    india.sort(key=lambda r: -r[5])
    world.sort(key=lambda r: -r[5])
    OUT.mkdir(exist_ok=True)
    meta = {"source": "GeoNames (geonames.org), CC BY 4.0, via geonamescache 3.0.2",
            "fields_in": ["geonameId", "name", "admin1", "lat", "lon", "population", "aliases"],
            "fields_world": ["geonameId", "name", "country", "lat", "lon", "population", "timezone"]}
    json.dump({**meta, "states": {k: {"en": v[0], "hi": v[1]} for k, v in STATES.items()}, "rows": india},
              open(OUT / "india.json", "w"), ensure_ascii=False, separators=(",", ":"))
    used = sorted({r[2] for r in world})
    json.dump({**meta, "countries": {k: countries.get(k, k) for k in used}, "rows": world},
              open(OUT / "world.json", "w"), ensure_ascii=False, separators=(",", ":"))
    print("india", len(india), "world", len(world))


main()
