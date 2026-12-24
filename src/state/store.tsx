/* Prototipin sahte arka ucu: hesaplar, oturum ve kayıt taslağı. Her şey tarayıcıda kalır. */
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

export type AccountType = "individual" | "company";
export type Provider = "email" | "google" | "github";
export interface Company {
  name: string; country: string; vatId: string; taxOffice: string; taxNumber: string; taxId: string;
  street: string; postalCode: string; city: string; invoiceEmail: string; teamSize: string;
}
export interface Account {
  email: string; name: string; type: AccountType; provider: Provider; passwordHash: string | null;
  marketing: boolean; verified: boolean; company: Company | null;
}
/* password yalnızca bellekte durur, depoya yazılmaz. */
export interface Draft {
  type: AccountType | null; provider: Provider; name: string; email: string; password: string; passwordHash: string | null;
  terms: boolean; marketing: boolean; detailsDone: boolean; company: Company | null;
}
interface Data {
  accounts: Account[]; draft: Draft; pendingEmail: string | null; resetEmail: string | null; failedAttempts: number; lockedUntil: number;
}

export const DEMO = { email: "elif@example.com", password: "serverdone2026" };
export const TEST_CODE = "123456";
export const SOCIAL_PROFILE = { name: "Deniz Arslan", email: "deniz.arslan@example.com" };
const MAX_ATTEMPTS = 5;
const LOCK_MS = 60_000;
const DATA_KEY = "serverdone-data";
const SESSION_KEY = "serverdone-session";

/* Güvenlik için değil: denemede yazılan parola depoda düz metin görünmesin diye basit özet. */
export const hash = (s: string) => {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const ch of s) {
    const c = ch.codePointAt(0)!;
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  return (a >>> 0).toString(36) + (b >>> 0).toString(36);
};

export const emptyCompany = (invoiceEmail = ""): Company => ({
  name: "", country: "", vatId: "", taxOffice: "", taxNumber: "", taxId: "", street: "", postalCode: "", city: "", invoiceEmail, teamSize: "",
});
const emptyDraft: Draft = {
  type: null, provider: "email", name: "", email: "", password: "", passwordHash: null, terms: false, marketing: false, detailsDone: false, company: null,
};
const demoAccount: Account = {
  email: DEMO.email, name: "Elif Kaya", type: "company", provider: "email", passwordHash: hash(DEMO.password), marketing: false, verified: true,
  company: {
    ...emptyCompany(DEMO.email), name: "Kaya Studio", country: "TR", taxOffice: "Beşiktaş", taxNumber: "1234567890",
    street: "Barbaros Bulvarı 12", postalCode: "34353", city: "Istanbul", teamSize: "2–10",
  },
};
const initial = (): Data => ({ accounts: [demoAccount], draft: emptyDraft, pendingEmail: null, resetEmail: null, failedAttempts: 0, lockedUntil: 0 });

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

function loadData(): Data {
  try {
    const raw = JSON.parse(localStorage.getItem(DATA_KEY) ?? "null");
    if (raw && Array.isArray(raw.accounts)) return { ...initial(), ...raw, draft: { ...emptyDraft, ...raw.draft } };
  } catch { /* bozuk veri: baştan başla */ }
  return initial();
}
function saveData(d: Data) {
  try { localStorage.setItem(DATA_KEY, JSON.stringify({ ...d, draft: { ...d.draft, password: "" } })); } catch { /* yoksay */ }
}
function loadSession() {
  try { return localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY); } catch { return null; }
}
/* keep: tarayıcı kapanınca da sürsün (localStorage); değilse yalnızca bu sekme (sessionStorage). */
function saveSession(email: string | null, keep = true) {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (email) (keep ? localStorage : sessionStorage).setItem(SESSION_KEY, email);
  } catch { /* yoksay */ }
}

export type SignInResult = "ok" | "wrong" | "locked" | "unverified";

function useStoreValue() {
  const [data, setData] = useState(loadData);
  const [session, setSession] = useState(loadSession);
  // En güncel veri: aynı olayda art arda yapılan güncellemeler birbirini ezmesin.
  const ref = useRef(data);
  const update = useCallback((patch: Partial<Data>) => {
    ref.current = { ...ref.current, ...patch };
    saveData(ref.current);
    setData(ref.current);
  }, []);

  const actions = useMemo(() => {
    const find = (email: string) => ref.current.accounts.find((a) => same(a.email, email));
    const startSession = (email: string, keep = true) => { saveSession(email, keep); setSession(email); };
    const enter = (acc: Account, keep: boolean): SignInResult => {
      if (!acc.verified) { update({ pendingEmail: acc.email, failedAttempts: 0 }); return "unverified"; }
      update({ failedAttempts: 0, lockedUntil: 0 });
      startSession(acc.email, keep);
      return "ok";
    };
    return {
      setDraft: (patch: Partial<Draft>) => update({ draft: { ...ref.current.draft, ...patch } }),
      /* Doğrulanmamış hesaplar yeniden kayıtla ezilebilir; doğrulanmışlar ezilemez. */
      emailTaken: (email: string) => !!find(email)?.verified,
      /* Taslaktan doğrulanmamış hesap üretir ve doğrulama adımına hazırlar. */
      createAccount: (patch: Partial<Draft> = {}) => {
        const d = { ...ref.current.draft, ...patch };
        const acc: Account = {
          email: d.email.trim(), name: d.name.trim(), type: d.type ?? "individual", provider: d.provider, passwordHash: d.passwordHash,
          marketing: d.marketing, verified: false, company: d.type === "company" ? d.company : null,
        };
        update({
          draft: d, pendingEmail: acc.email,
          accounts: [...ref.current.accounts.filter((a) => !same(a.email, acc.email) && !(ref.current.pendingEmail && !a.verified && same(a.email, ref.current.pendingEmail))), acc],
        });
      },
      changePendingEmail: (email: string) => {
        const old = ref.current.pendingEmail;
        if (!old) return;
        const next = email.trim();
        update({
          pendingEmail: next, draft: { ...ref.current.draft, email: next },
          accounts: ref.current.accounts
            .filter((a) => same(a.email, old) || !same(a.email, next))
            .map((a) => same(a.email, old)
              ? { ...a, email: next, company: a.company && { ...a.company, invoiceEmail: same(a.company.invoiceEmail, old) ? next : a.company.invoiceEmail } }
              : a),
        });
      },
      verify: (code: string) => {
        const email = ref.current.pendingEmail;
        if (code !== TEST_CODE || !email) return false;
        update({ pendingEmail: null, draft: emptyDraft, accounts: ref.current.accounts.map((a) => (same(a.email, email) ? { ...a, verified: true } : a)) });
        startSession(email);
        return true;
      },
      signIn: (email: string, password: string, keep: boolean): SignInResult => {
        if (ref.current.lockedUntil > Date.now()) return "locked";
        const acc = find(email);
        if (acc?.passwordHash && acc.passwordHash === hash(password)) return enter(acc, keep);
        const failed = ref.current.failedAttempts + 1;
        if (failed >= MAX_ATTEMPTS) { update({ failedAttempts: 0, lockedUntil: Date.now() + LOCK_MS }); return "locked"; }
        update({ failedAttempts: failed });
        return "wrong";
      },
      /* Bu sağlayıcıyla açılmış hesap yoksa demo hesaba girer. */
      signInWith: (provider: Provider, keep: boolean): SignInResult =>
        enter(ref.current.accounts.findLast((a) => a.provider === provider) ?? find(DEMO.email) ?? demoAccount, keep),
      signOut: () => { saveSession(null); setSession(null); },
      requestReset: (email: string) => update({ resetEmail: email.trim() }),
      resetPassword: (password: string) => {
        const email = ref.current.resetEmail;
        if (!email) return;
        update({
          resetEmail: null, failedAttempts: 0, lockedUntil: 0,
          accounts: ref.current.accounts.map((a) => (same(a.email, email) ? { ...a, passwordHash: hash(password) } : a)),
        });
      },
      hasAccount: (email: string | null) => !!email && !!find(email),
    };
  }, [update]);

  const user = session ? (data.accounts.find((a) => same(a.email, session)) ?? null) : null;
  return { ...data, user, ...actions };
}

const Ctx = createContext<ReturnType<typeof useStoreValue> | null>(null);
export const StoreProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useStoreValue()}>{children}</Ctx.Provider>;
export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("StoreProvider eksik");
  return c;
}

/* ——— Prototip paneli ———
   Her ekran, ihtiyaç duyduğu örnek veriyle depoya yazılır ve sayfa yeniden yüklenir;
   böylece ekranların yönlendirme korumalarıyla yarışılmaz. */
export function jumpTo(path: string) {
  const d = loadData();
  const type = d.draft.type ?? "individual";
  const sample = { name: d.draft.name || "Mert Demir", email: d.draft.email || "mert@example.com", passwordHash: d.draft.passwordHash ?? hash(DEMO.password), terms: true };
  if (path.startsWith("/signup") || path === "/verify" || path.startsWith("/signin")) saveSession(null);
  if (path === "/signup/details") d.draft = { ...d.draft, type };
  if (path === "/signup/company") d.draft = { ...d.draft, ...sample, type: "company", detailsDone: true };
  if (path === "/verify" && !d.pendingEmail) {
    d.pendingEmail = sample.email;
    d.accounts = [
      ...d.accounts.filter((a) => !same(a.email, sample.email)),
      { email: sample.email, name: sample.name, type: "individual", provider: "email", passwordHash: sample.passwordHash, marketing: false, verified: false, company: null },
    ];
  }
  if (path === "/reset" && !d.resetEmail) d.resetEmail = DEMO.email;
  if (path === "/welcome" && !loadSession()) saveSession(DEMO.email);
  saveData(d);
  window.location.hash = `#${path}`;
  window.location.reload();
}
export function resetAll() {
  try { localStorage.removeItem(DATA_KEY); } catch { /* yoksay */ }
  saveSession(null);
  window.location.hash = "#/";
  window.location.reload();
}
