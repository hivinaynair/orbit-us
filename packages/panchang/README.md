# @repo/panchang

Daily timings for any place and date: sunrise/sunset, moonrise/moonset, tithi, nakshatra, yoga,
karana, Rahu Kaal, Yamaganda, Gulika, Abhijit, Brahma and Vijaya muhurta, Dur Muhurtam, Vela times,
Choghadiya and Hora, plus `talkWindows()` for the health lens (no astrology).

```ts
import { dayPanchang } from "@repo/panchang";
dayPanchang(new Date("2026-12-14T12:00:00Z"), { lat: 28.61, lon: 77.21, tz: "Asia/Kolkata" });
```

- Checked against Drik Panchang for 7 cities and dates (Delhi, Mumbai summer and winter, Bengaluru,
  Chennai, Kolkata, London, New York over the DST change): 52 instants within 90 s, Moon-based ends
  within 180 s. Fixture: `test/fixtures/drik.json`.
- Sunrise uses the Sun's upper limb with refraction; moonrise uses the Moon's centre at altitude 0
  (both match Drik). Lahiri ayanamsa differs from Drik by a constant ~24″.
- Returns `null` on polar day/night (no sunrise).
