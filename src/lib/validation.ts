import { isEU, vatPrefix } from "./countries";

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
export const emailError = (s: string) => (isEmail(s) ? undefined : "Type a valid e-mail, like name@company.com");
export const required = (s: string, message: string) => (s.trim() ? undefined : message);

export const PASSWORD_RULES = [
  { id: "length", label: "At least 10 characters", test: (p: string) => p.length >= 10 },
  { id: "letter", label: "One letter", test: (p: string) => /\p{L}/u.test(p) },
  { id: "digit", label: "One number", test: (p: string) => /\d/.test(p) },
];
export const passwordError = (p: string) =>
  !p ? "Choose a password" : PASSWORD_RULES.every((r) => r.test(p)) ? undefined : "This password doesn't meet every rule below yet";

/* AB KDV numarası biçimleri (ülke öneki hariç). Yalnızca biçim; VIES sorgusu bu prototipte yok. */
const VAT: Record<string, RegExp> = {
  AT: /^U\d{8}$/, BE: /^[01]\d{9}$/, BG: /^\d{9,10}$/, HR: /^\d{11}$/, CY: /^\d{8}[A-Z]$/, CZ: /^\d{8,10}$/,
  DK: /^\d{8}$/, EE: /^\d{9}$/, FI: /^\d{8}$/, FR: /^[A-Z0-9]{2}\d{9}$/, DE: /^\d{9}$/, GR: /^\d{9}$/,
  HU: /^\d{8}$/, IE: /^(\d{7}[A-Z]{1,2}|\d[A-Z+*]\d{5}[A-Z])$/, IT: /^\d{11}$/, LV: /^\d{11}$/, LT: /^(\d{9}|\d{12})$/,
  LU: /^\d{8}$/, MT: /^\d{8}$/, NL: /^\d{9}B\d{2}$/, PL: /^\d{10}$/, PT: /^\d{9}$/, RO: /^\d{2,10}$/,
  SK: /^\d{10}$/, SI: /^\d{8}$/, ES: /^[A-Z0-9]\d{7}[A-Z0-9]$/, SE: /^\d{12}$/,
};
const VAT_SAMPLE: Record<string, string> = {
  AT: "U12345678", BE: "0123456789", BG: "123456789", HR: "12345678901", CY: "12345678X", CZ: "12345678",
  DK: "12345678", EE: "123456789", FI: "12345678", FR: "12345678901", DE: "123456789", GR: "123456789",
  HU: "12345678", IE: "1234567AB", IT: "12345678901", LV: "12345678901", LT: "123456789", LU: "12345678",
  MT: "12345678", NL: "123456789B01", PL: "1234567890", PT: "123456789", RO: "12345678", SK: "1234567890",
  SI: "12345678", ES: "A1234567B", SE: "123456789012",
};
export const normalizeVat = (s: string) => s.toUpperCase().replace(/[\s.\-/]/g, "");
export const vatSample = (country: string) => vatPrefix(country) + (VAT_SAMPLE[country] ?? "");
export const isVatValid = (country: string, value: string) => {
  const v = normalizeVat(value), prefix = vatPrefix(country);
  return isEU(country) && v.startsWith(prefix) && VAT[country].test(v.slice(prefix.length));
};
export const vatError = (country: string, value: string) =>
  !value.trim() ? "Type your VAT ID" : isVatValid(country, value) ? undefined : `This VAT ID doesn't look right. It should look like ${vatSample(country)}`;

/* Ters yükümlülük (reverse charge): geçerli AB KDV numarasında uygulanır. */
export const reverseCharge = (country: string, vat: string) => isVatValid(country, vat);
