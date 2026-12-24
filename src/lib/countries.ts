const EU = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(" ");
const OTHER = (
  "AF AL DZ AD AO AG AR AM AU AZ BS BH BD BB BY BZ BJ BT BO BA BW BR BN BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI CU " +
  "DJ DM DO EC EG SV GQ ER SZ ET FJ GA GM GE GH GD GT GN GW GY HT HN HK IS IN ID IR IQ IL JM JP JO KZ KE KI XK KW KG LA LB LS " +
  "LR LY LI MO MG MW MY MV ML MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH QA " +
  "RU RW KN LC VC WS SM ST SA SN RS SC SL SG SB SO ZA KR SS LK SD SR CH SY TW TJ TZ TH TL TG TO TT TN TM TV UG UA AE GB US UY " +
  "UZ VU VA VE VN YE ZM ZW"
).split(" ");

const names = new Intl.DisplayNames(["en"], { type: "region" });
export const countryName = (code: string) => (code === "TR" ? "Türkiye" : (names.of(code) ?? code));
export const isEU = (code: string) => EU.includes(code);
/* Yunanistan'ın KDV öneki ülke kodundan farklıdır (EL). */
export const vatPrefix = (code: string) => (code === "GR" ? "EL" : code);

export interface Country { code: string; name: string }
const list = (codes: string[]): Country[] =>
  codes.map((code) => ({ code, name: countryName(code) })).sort((a, b) => a.name.localeCompare(b.name, "en"));

export const COUNTRY_GROUPS: { label: string; items: Country[] }[] = [
  { label: "Suggested", items: [{ code: "TR", name: "Türkiye" }, { code: "DE", name: "Germany" }] },
  { label: "European Union", items: list(EU.filter((c) => c !== "DE")) },
  { label: "Other countries", items: list(OTHER) },
];

const fold = (s: string) => s.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/ı/g, "i");
const ALIAS: Record<string, string> = { TR: "turkey turkiye", DE: "deutschland", GB: "uk england", US: "usa america", NL: "holland", CZ: "czech republic" };

export function searchCountries(query: string) {
  const q = fold(query.trim());
  if (!q) return COUNTRY_GROUPS;
  return COUNTRY_GROUPS
    .map((g) => ({ ...g, items: g.items.filter((c) => c.code.toLowerCase() === q || fold(c.name).includes(q) || ALIAS[c.code]?.includes(q)) }))
    .filter((g) => g.items.length);
}
