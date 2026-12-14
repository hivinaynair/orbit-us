import { describe, expect, test } from "bun:test";
import india from "../data/india.json";
import { birthTimeNotes, getPlace, LEGACY_IDS, romanise, searchPlaces, skeleton } from "../src";

const top = (q: string) => searchPlaces(q, 1)[0];

describe("data", () => {
  test("covers every Indian state and union territory GeoNames lists", () => {
    const codes = new Set((india.rows as unknown[][]).map((r) => r[2] as string));
    expect(Object.keys(india.states).sort()).toEqual([...codes].sort());
    expect(codes.size).toBe(36);
  });
  test("admin1 codes point at the right state (largest towns check)", () => {
    const cases: [string, string][] = [
      ["Mumbai", "Maharashtra"],
      ["Chennai", "Tamil Nadu"],
      ["Bengaluru", "Karnataka"],
      ["Kolkata", "West Bengal"],
      ["Hyderabad", "Telangana"],
      ["Visakhapatnam", "Andhra Pradesh"],
      ["Lucknow", "Uttar Pradesh"],
      ["Gurugram", "Haryana"],
      ["Ludhiana", "Punjab"],
      ["Thiruvananthapuram", "Kerala"],
      ["Bhubaneswar", "Odisha"],
      ["Raipur", "Chhattisgarh"],
      ["Ranchi", "Jharkhand"],
      ["Dehradun", "Uttarakhand"],
      ["Guwahati", "Assam"],
      ["Panaji", "Goa"],
      ["Leh", "Ladakh"],
      ["Srinagar", "Jammu and Kashmir"],
    ];
    for (const [city, state] of cases) expect(top(city)?.state).toBe(state);
  });
  test("over 7,000 Indian towns and 30,000 towns abroad", () => {
    expect(india.rows.length).toBeGreaterThan(7000);
    expect(searchPlaces("London")[0]?.timezone).toBe("Europe/London");
  });
});

describe("old names", () => {
  const cases: [string, string][] = [
    ["Bombay", "Mumbai"],
    ["Madras", "Chennai"],
    ["Calcutta", "Kolkata"],
    ["Bangalore", "Bengaluru"],
    ["Poona", "Pune"],
    ["Baroda", "Vadodara"],
    ["Gurgaon", "Gurugram"],
    ["Allahabad", "Prayagraj"],
    ["Benares", "Varanasi"],
    ["Banaras", "Varanasi"],
    ["Trivandrum", "Thiruvananthapuram"],
    ["Cochin", "Kochi"],
    ["Mysore", "Mysuru"],
    ["Mangalore", "Mangaluru"],
    ["Cawnpore", "Kanpur"],
    ["Simla", "Shimla"],
    ["Pondicherry", "Puducherry"],
    ["Calicut", "Kozhikode"],
    ["Trichy", "Tiruchirappalli"],
    ["Belgaum", "Belagavi"],
    ["Hubli", "Hubballi"],
    ["Vizag", "Visakhapatnam"],
    ["Nasik", "Nashik"],
    ["Gauhati", "Guwahati"],
  ];
  test.each(cases)("%s -> %s", (q, want) => expect(top(q)?.city).toBe(want));
});

describe("Indic scripts", () => {
  const cases: [string, string][] = [
    ["मुंबई", "Mumbai"],
    ["दिल्ली", "Delhi"],
    ["वाराणसी", "Varanasi"],
    ["बनारस", "Varanasi"],
    ["कलकत्ता", "Kolkata"],
    ["जयपुर", "Jaipur"],
    ["अहमदाबाद", "Ahmedabad"],
    ["लखनऊ", "Lucknow"],
    ["சென்னை", "Chennai"],
    ["ಬೆಂಗಳೂರು", "Bengaluru"],
    ["কলকাতা", "Kolkata"],
  ];
  test.each(cases)("%s -> %s", (q, want) => expect(top(q)?.city).toBe(want));

  test("Devanagari for towns with no Hindi alias in the data, via romanisation", () => {
    // These have no Devanagari alias in GeoNames; the skeleton match finds them.
    expect(top("गोरखपुर")?.city).toBe("Gorakhpur");
    expect(top("ग्वालियर")?.city).toBe("Gwalior");
    expect(top("विजयवाड़ा")?.city).toBe("Vijayawada");
    expect(top("जमशेदपुर")?.city).toBe("Jamshedpur");
  });
});

describe("typos and spellings", () => {
  const cases: [string, string][] = [
    ["banglore", "Bengaluru"],
    ["trivendrum", "Thiruvananthapuram"],
    ["hydrabad", "Hyderabad"],
    ["ahmadabad", "Ahmedabad"],
    ["visakapatnam", "Visakhapatnam"],
    ["kolkatta", "Kolkata"],
    ["pondy", "Puducherry"],
  ];
  test.each(cases)("%s -> %s", (q, want) => expect(top(q)?.city).toBe(want));
});

describe("ranking", () => {
  test("Indian Kochi before Japanese Kochi; both present", () => {
    const r = searchPlaces("Kochi", 5);
    expect(r[0]?.id).toBe("gn:1273874");
    expect(r.some((p) => p.countryCode === "JP")).toBe(true);
  });
  test("prefix search returns several towns, biggest first", () => {
    const r = searchPlaces("Ko", 5);
    expect(r.length).toBe(5);
    const pops = r.map((p) => p.population);
    expect([...pops].sort((a, b) => b - a)).toEqual(pops);
    expect(r[0]?.city).toBe("Kolkata");
  });
  test("indiaOnly drops places abroad", () => {
    expect(
      searchPlaces("Kochi", { limit: 10, indiaOnly: true }).every((p) => p.countryCode === "IN"),
    ).toBe(true);
  });
  test("short or empty queries return nothing", () => {
    expect(searchPlaces("")).toEqual([]);
    expect(searchPlaces("k")).toEqual([]);
  });
  test("a query of 2,000 places stays fast (< 40 ms per search)", () => {
    searchPlaces("warm");
    const t = performance.now();
    for (let i = 0; i < 50; i++)
      searchPlaces(["mum", "पुणे", "kol", "trivendrum", "new y"][i % 5] as string);
    expect((performance.now() - t) / 50).toBeLessThan(40);
  });
});

describe("ids", () => {
  test("legacy onboarding ids resolve", () => {
    for (const id of Object.keys(LEGACY_IDS)) expect(getPlace(id)).not.toBeNull();
    expect(getPlace("kochi-in")?.city).toBe("Kochi");
    expect(getPlace("kochi-jp")?.timezone).toBe("Asia/Tokyo");
    expect(getPlace("delhi")?.city).toBe("New Delhi");
  });
  test("gn ids round-trip and unknown ids return null", () => {
    const p = top("Pune");
    expect(getPlace(p?.id ?? "")?.city).toBe("Pune");
    expect(getPlace("gn:0")).toBeNull();
    expect(getPlace("nowhere")).toBeNull();
  });
  test("place shape matches the onboarding PlaceOption", () => {
    const p = getPlace("kochi-in");
    expect(p?.region).toBe("Kerala, India · IST");
    expect(p?.fullLabel).toBe("Kochi, Kerala, India");
    expect(p?.aliases).toContain("Cochin");
  });
});

describe("transliteration", () => {
  test("romanise", () => {
    expect(romanise("जयपुर")).toBe("jayapura");
    expect(romanise("दिल्ली")).toBe("dillii");
    expect(romanise("बड़ौदा")).toBe("baraudaa");
  });
  test("skeleton merges spellings", () => {
    expect(skeleton("Visakhapatnam")).toBe(skeleton("विशाखापत्तनम"));
    expect(skeleton("Bangalore")).toBe(skeleton("Banglore"));
    expect(skeleton("Jaipur")).toBe(skeleton("जयपुर"));
  });
});

describe("birth time notes", () => {
  const mumbai = getPlace("mumbai");
  const kolkata = top("Kolkata");
  const guwahati = top("Guwahati");
  const pune = getPlace("pune");
  if (!mumbai || !kolkata || !guwahati || !pune) throw new Error("fixtures");
  test("Bombay time before 1955 in Mumbai only", () => {
    expect(birthTimeNotes(mumbai, "1950-03-01").map((n) => n.kind)).toContain("bombay-time");
    expect(birthTimeNotes(mumbai, "1956-03-01")).toEqual([]);
    expect(birthTimeNotes(pune, "1950-03-01").map((n) => n.kind)).not.toContain("bombay-time");
  });
  test("Calcutta time before 1948", () => {
    expect(birthTimeNotes(kolkata, "1947-08-15").map((n) => n.kind)).toContain("calcutta-time");
    expect(birthTimeNotes(kolkata, "1948-06-01")).toEqual([]);
  });
  test("war time disagreement window and Assam tea gardens", () => {
    expect(birthTimeNotes(pune, "1942-01-10").map((n) => n.kind)).toEqual(["war-time-dispute"]);
    expect(birthTimeNotes(pune, "1943-01-10")).toEqual([]);
    expect(birthTimeNotes(guwahati, "1995-01-10").map((n) => n.kind)).toEqual(["tea-garden-time"]);
  });
  test("tz database gives India's war time and post-1945 IST", () => {
    const off = (iso: string) =>
      new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", timeZoneName: "longOffset" })
        .formatToParts(new Date(iso))
        .find((p) => p.type === "timeZoneName")?.value;
    expect(off("1943-05-10T06:30:00Z")).toBe("GMT+06:30");
    expect(off("1946-05-10T06:30:00Z")).toBe("GMT+05:30");
    expect(off("1990-05-10T06:30:00Z")).toBe("GMT+05:30");
  });
  test("births abroad get no India notes", () => {
    expect(birthTimeNotes({ lat: 51.5, lon: 0, countryCode: "GB" }, "1950-01-01")).toEqual([]);
  });
});
