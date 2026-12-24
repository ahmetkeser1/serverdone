import { motion } from "motion/react";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";
import { useStore } from "../state/store";
import { IsoServer, Logo } from "./Art";
import { InvoicePreview } from "./InvoicePreview";
import { ThemeToggle } from "./ThemeToggle";

const PANEL: Record<string, { title: string; text: string }> = {
  "/signup": { title: "Your server, ready for the job.", text: "Say what it's for, or choose every part yourself. We build it in Germany." },
  "/signup/details": { title: "You keep the keys.", text: "Every password, address and login is handed to you when the server is ready." },
  "/signup/company": { title: "Invoices your accountant will accept.", text: "This is how your details will appear on them." },
  "/verify": { title: "Almost there.", text: "Once your e-mail is confirmed, your first server is about three minutes away." },
  "/signin": { title: "Everything where you left it.", text: "Your servers keep running in Germany, backed up every night." },
  "/forgot": { title: "Your servers aren't affected.", text: "Resetting your account password doesn't touch the passwords on your servers." },
  "/reset": { title: "Your servers aren't affected.", text: "Resetting your account password doesn't touch the passwords on your servers." },
};

function Steps({ path, company }: { path: string; company: boolean }) {
  const steps = [
    { path: "/signup", label: "Account type" },
    { path: "/signup/details", label: "Your details" },
    ...(company ? [{ path: "/signup/company", label: "Company details" }] : []),
    { path: "/verify", label: "Verify e-mail" },
  ];
  const at = steps.findIndex((s) => s.path === path);
  if (at < 0) return null;
  return (
    <ol aria-label="Sign-up progress" className="mb-8 flex gap-2">
      {steps.map((s, i) => (
        <li key={s.path} aria-current={i === at ? "step" : undefined} className="min-w-0 flex-1">
          <span className={cn("block h-1 rounded-full transition-colors duration-300", i <= at ? "bg-primary" : "bg-line-strong")} />
          <span className={cn("mt-2 block text-xs leading-4", i === at ? "font-medium text-fg" : "text-subtle")}>{s.label}</span>
        </li>
      ))}
    </ol>
  );
}

export function AuthLayout() {
  const { pathname } = useLocation();
  const { user, draft, pendingEmail, accounts } = useStore();

  // Ekranların ön koşulları: eksik adıma ya da biten akışın sonuna yönlendirir.
  const isReset = pathname === "/forgot" || pathname === "/reset";
  let redirect: string | null = null;
  if (user && !isReset) redirect = "/welcome";
  else if (pathname === "/signup/details" && !draft.type) redirect = "/signup";
  else if (pathname === "/signup/company" && draft.type !== "company") redirect = "/signup";
  else if (pathname === "/signup/company" && !draft.detailsDone) redirect = "/signup/details";
  else if (pathname === "/verify" && !pendingEmail) redirect = "/signin";
  if (redirect) return <Navigate to={redirect} replace />;

  const pending = pathname === "/verify" ? accounts.find((a) => a.email === pendingEmail) : undefined;
  const isCompany = (pending?.type ?? draft.type) === "company";
  const panel = PANEL[pathname];

  return (
    <div className="grid min-h-[calc(100dvh-32px)] lg:grid-cols-2">
      <div className="flex min-w-0 flex-col px-4 py-6 sm:px-8">
        <header className="flex items-center justify-between">
          <Link to="/" aria-label="Serverdone home" className="flex"><Logo /></Link>
          <ThemeToggle />
        </header>
        <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-12">
          <Steps path={pathname} company={isCompany} />
          <motion.div key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}>
            <Outlet />
          </motion.div>
        </main>
      </div>
      <aside className="hidden p-4 pl-0 lg:block">
        <div className="sticky top-4 flex h-[calc(100dvh-64px)] min-h-[560px] flex-col items-center justify-center gap-12 overflow-hidden rounded-3xl bg-linear-to-br from-[#0B1A47] to-[#142E7A] p-12 text-white">
          <motion.div key={pathname === "/signup/company" ? "invoice" : "server"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="flex w-full justify-center">
            {pathname === "/signup/company" ? <InvoicePreview /> : <IsoServer glow className="w-full max-w-[320px]" />}
          </motion.div>
          <div className="max-w-sm text-center">
            <p className="text-balance font-display text-2xl font-semibold leading-8">{panel.title}</p>
            <p className="mt-2 text-white/75">{panel.text}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
