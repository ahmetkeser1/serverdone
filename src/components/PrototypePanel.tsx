import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { DEMO, TEST_CODE, jumpTo, resetAll, useStore } from "../state/store";
import { Badge, Button } from "./ui";

const SCREENS = [
  ["/", "Landing"], ["/signup", "Account type"], ["/signup/details", "Your details"], ["/signup/company", "Company details"], ["/verify", "Verify e-mail"],
  ["/signin", "Sign in"], ["/forgot", "Forgot password"], ["/reset", "New password"], ["/welcome", "Account ready"],
];

/* Herkese açık adreste gerçek site sanılmasın diye her ekranın üstünde durur. Yüksekliği 32 px; tam boy ekranlar bunu hesaba katar. */
export const PrototypeBar = () => (
  <p role="note" className="flex h-8 items-center justify-center bg-accent-soft px-4 text-[13px] font-medium text-accent-fg">Prototype, no real accounts</p>
);

/* Prototip paneli: ürünün parçası değildir. Shift+P ya da sağ alttaki turuncu nokta açar. */
export function PrototypePanel() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user, signOut } = useStore();
  const panel = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Yazı yazarken büyük P harfi paneli açmasın.
      const typing = e.target instanceof HTMLElement && e.target.matches("input:not([type=checkbox]), textarea, [contenteditable]");
      if (e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && e.code === "KeyP" && !typing) { e.preventDefault(); setOpen((o) => !o); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { if (open) panel.current?.focus(); }, [open]);

  const close = () => { setOpen(false); dot.current?.focus(); };

  return (
    <div lang="tr" className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {open && (
        <div ref={panel} tabIndex={-1} role="dialog" aria-label="Prototip paneli" onKeyDown={(e) => { if (e.key === "Escape") close(); }}
          className="scrollbar-thin max-h-[calc(100dvh-80px)] w-[calc(100vw-32px)] max-w-80 overflow-y-auto rounded-2xl border border-line bg-surface p-4 text-sm shadow-sd-lg outline-none">
          <div className="flex items-center justify-between">
            <Badge tone="accent">Prototip</Badge>
            <Button variant="ghost" size="icon" aria-label="Paneli kapat" onClick={close}><X /></Button>
          </div>
          <p className="mt-2 text-[13px] leading-5 text-muted">Bu panel ürünün parçası değil. Veriler yalnızca bu tarayıcıda durur; gerçek parola yazma.</p>
          <p className="mb-2 mt-4 text-[13px] font-medium">Ekrana git</p>
          <div className="grid grid-cols-2 gap-2">
            {SCREENS.map(([path, label]) => (
              <Button key={path} size="sm" variant={path === pathname ? "soft" : "secondary"} aria-current={path === pathname ? "page" : undefined} className="justify-start" onClick={() => jumpTo(path)}>{label}</Button>
            ))}
          </div>
          <p className="mb-2 mt-4 text-[13px] font-medium">Veriler</p>
          <div className="grid gap-2">
            <Button size="sm" variant="secondary" onClick={() => jumpTo("/signin?demo=1")}>Demo hesapla doldur</Button>
            <Button size="sm" variant="secondary" disabled={!user} onClick={signOut}>Oturumu kapat</Button>
            <Button size="sm" variant="secondary" className="text-danger" onClick={resetAll}>Verileri sıfırla</Button>
          </div>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 border-t border-line pt-4 text-[13px]">
            <dt className="text-subtle">Demo</dt><dd className="font-mono">{DEMO.email}</dd>
            <dt className="text-subtle">Parola</dt><dd className="font-mono">{DEMO.password}</dd>
            <dt className="text-subtle">Kod</dt><dd className="font-mono">{TEST_CODE}</dd>
          </dl>
        </div>
      )}
      <button ref={dot} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Prototip panelini aç veya kapat (Shift+P)" title="Prototip paneli (Shift+P)"
        className="flex size-8 cursor-pointer items-center justify-center rounded-full"><span className="size-4 rounded-full bg-accent shadow-sd-md" /></button>
    </div>
  );
}
