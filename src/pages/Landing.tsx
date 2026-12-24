import * as Menu from "@radix-ui/react-dropdown-menu";
import { Activity, Check, ChevronDown, Flame, HeartHandshake, KeyRound, LockKeyhole, Menu as MenuIcon, MoonStar, MousePointerClick, ServerCog, ShieldCheck, SlidersHorizontal, Wand2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { IsoServer, Logo } from "../components/Art";
import { ThemeToggle, menuContent, menuItem } from "../components/ThemeToggle";
import { Badge, Button, ButtonLink, Card } from "../components/ui";
import { cn, money } from "../lib/utils";
import { useStore } from "../state/store";

const NAV = [
  { to: "/#how", label: "How it works" },
  { to: "/#pricing", label: "Pricing" },
  { to: "/#faq", label: "FAQ" },
];
const wrap = "mx-auto w-full max-w-[1120px] px-4 sm:px-8";
const GetStarted = ({ className }: { className?: string }) => <ButtonLink to="/signup" size="lg" className={className}>Get started</ButtonLink>;

function Header() {
  const { user } = useStore();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <div className={cn(wrap, "flex h-16 items-center justify-between gap-4")}>
        <Link to="/" aria-label="Serverdone home" className="flex"><Logo /></Link>
        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {NAV.map((n) => <Link key={n.to} to={n.to} className="rounded-sm text-sm font-medium text-muted hover:text-fg">{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <><span className="max-w-40 truncate px-2 text-sm font-medium">{user.name}</span><ButtonLink to="/welcome">Open dashboard</ButtonLink></>
            ) : (
              <><ButtonLink to="/signin" variant="secondary">Sign in</ButtonLink><ButtonLink to="/signup">Get started</ButtonLink></>
            )}
          </div>
          <Menu.Root modal={false}>
            <Menu.Trigger asChild><Button variant="ghost" size="icon" aria-label="Menu" className="md:hidden"><MenuIcon className="!size-5" /></Button></Menu.Trigger>
            <Menu.Portal>
              <Menu.Content align="end" sideOffset={8} className={menuContent}>
                {NAV.map((n) => <Menu.Item key={n.to} asChild className={menuItem}><Link to={n.to}>{n.label}</Link></Menu.Item>)}
                <Menu.Separator className="my-2 h-px bg-line" />
                {user ? (
                  <><Menu.Label className="truncate px-2 py-1 text-[13px] text-subtle">{user.name}</Menu.Label><Menu.Item asChild className={menuItem}><Link to="/welcome">Open dashboard</Link></Menu.Item></>
                ) : (
                  <><Menu.Item asChild className={menuItem}><Link to="/signin">Sign in</Link></Menu.Item><Menu.Item asChild className={cn(menuItem, "font-medium text-primary")}><Link to="/signup">Get started</Link></Menu.Item></>
                )}
              </Menu.Content>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-grid border-b border-line">
      <div className={cn(wrap, "grid items-center gap-12 py-12 md:grid-cols-[1.1fr_1fr] md:py-24")}>
        <div>
          <h1 className="text-balance font-display text-[40px] font-semibold leading-12 md:text-[56px] md:leading-16">Your server, ready for the job.</h1>
          <p className="mt-6 max-w-[480px] text-lg leading-7 text-muted">Tell us what it's for, or choose everything yourself. Serverdone builds it in Germany and hands it to you with every password.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <GetStarted />
            <ButtonLink to="/signin" variant="secondary" size="lg">Sign in</ButtonLink>
          </div>
        </div>
        <IsoServer glow className="mx-auto w-full max-w-[256px] md:max-w-[400px]" />
        <ul className="grid gap-4 text-sm font-medium text-muted sm:grid-cols-3 md:col-span-2">
          {["Built in Germany · EU data protection", "Ready in about three minutes", "Every password handed to you"].map((t) => (
            <li key={t} className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" strokeWidth={3} />{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const Section = ({ id, title, lead, children }: { id?: string; title: string; lead?: string; children: ReactNode }) => (
  <section id={id} tabIndex={id ? -1 : undefined} className={cn(wrap, "scroll-mt-16 py-12 outline-none md:py-16")}>
    <h2 className="text-balance font-display text-[32px] font-semibold leading-10">{title}</h2>
    {lead && <p className="mt-2 max-w-[560px] text-muted">{lead}</p>}
    <div className="mt-8">{children}</div>
  </section>
);

const WAYS = [
  { icon: <Wand2 />, title: "Ready-made", most: true, text: "Say what the server is for. We choose and install the right software.", points: ["For a website, web app, mobile app backend, CMS, AI agent or API", "Software chosen and set up for that job", "No technical choices to make"] },
  { icon: <SlidersHorizontal />, title: "Custom", most: false, text: "You know what you need. We build exactly that.", points: ["Choose the operating system and languages", "Add the databases and proxy you want", "Pick the hardware yourself"] },
];
const STEPS = [
  { Icon: MousePointerClick, title: "Choose", text: "Tell us the job, or pick every part." },
  { Icon: ServerCog, title: "We build it", text: "We open the server in Germany and install the software. It takes about three minutes." },
  { Icon: KeyRound, title: "You get the keys", text: "You receive the address, the logins and every password. The server is yours to use." },
];
const INCLUDED = [
  { Icon: MoonStar, title: "Nightly backups", text: "A fresh copy of your server every night." },
  { Icon: Activity, title: "Monitoring", text: "We watch whether your server is up, day and night." },
  { Icon: ShieldCheck, title: "Security updates", text: "Security fixes are installed for you." },
  { Icon: Flame, title: "Firewall", text: "Only the ports you need are open." },
  { Icon: LockKeyhole, title: "Free TLS", text: "Your domain runs on https at no extra cost." },
  { Icon: HeartHandshake, title: "Real-person help", text: "You write to us and a person answers." },
];
/* Fiyatlar kesinleşmedi; yalnızca burada durur ve yalnızca fiyat bölümünde gösterilir. */
const SIZES = [
  { name: "Small", price: 39, text: "For a website, a blog or a first project." },
  { name: "Medium", price: 78, text: "For a web app or a shop with steady visitors." },
  { name: "Large", price: 156, text: "For busy apps, large databases and AI agents." },
];
const FAQ = [
  { q: "Do you upload my code?", a: "No. We open the server, install the software and hand it over. You put your own code on it, with the logins we give you." },
  { q: "Where are the servers?", a: "In Germany. Your data is stored there and falls under EU data protection rules." },
  { q: "How do I pay?", a: "You buy prepaid credits by card. Each running server uses them up hour by hour." },
  { q: "Can I get a refund?", a: "Yes, within 14 days of buying credits, for the credits you haven't used." },
  { q: "Can I sign up as a company?", a: "Yes. Choose Company when you create your account, and your invoices will carry your company details and VAT ID." },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-sans font-medium tracking-normal hover:text-primary">
          {q}<ChevronDown className={cn("size-5 shrink-0 text-subtle transition-transform duration-200", open && "rotate-180")} />
        </button>
      </h3>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }} className="overflow-hidden">
              <p className="max-w-[640px] pb-6 text-muted">{a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Landing() {
  const { hash, key } = useLocation();
  useEffect(() => { document.title = "Serverdone · Your server, ready for the job"; }, []);
  // HashRouter'da çapalar "#/#pricing" biçimindedir; kaydırmayı ve odağı kendimiz yaparız.
  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null;
    if (!el) { if (key !== "default") window.scrollTo(0, 0); return; }
    el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    el.focus({ preventScroll: true });
  }, [hash, key]);

  return (
    <>
      <Header />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
        <Hero />
        <Section title="Two ways to start">
          <div className="grid gap-4 md:grid-cols-2">
            {WAYS.map((w) => (
              <Card key={w.title} className="p-6 md:p-8">
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary [&_svg]:size-6">{w.icon}</span>
                  {w.most && <Badge tone="accent">Most people</Badge>}
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold leading-8">{w.title}</h3>
                <p className="mt-2 text-muted">{w.text}</p>
                <ul className="mt-6 space-y-2">
                  {w.points.map((p) => <li key={p} className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" strokeWidth={3} />{p}</li>)}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        <section id="how" tabIndex={-1} className={cn(wrap, "scroll-mt-16 py-12 outline-none md:py-16")}>
          <div className="rounded-3xl bg-linear-to-br from-[#0B1A47] to-[#142E7A] p-6 text-white md:p-12">
            <h2 className="font-display text-[32px] font-semibold leading-10">How it works</h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-3">
              {STEPS.map(({ Icon, title, text }) => (
                <li key={title}>
                  <Icon className="size-8" strokeWidth={1.5} />
                  <h3 className="mt-4 font-display text-xl font-semibold leading-8">{title}</h3>
                  <p className="mt-1 text-white/75">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Section title="What's included" lead="Every server comes with these, whichever way you start.">
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map(({ Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <Icon className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.75} />
                <div><h3 className="font-sans font-semibold tracking-normal">{title}</h3><p className="text-muted">{text}</p></div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="pricing" title="Pricing" lead="Paid from prepaid credits, hour by hour. No free trial.">
          <div className="grid gap-4 md:grid-cols-3">
            {SIZES.map((s) => (
              <Card key={s.name} className="p-6">
                <h3 className="font-display text-xl font-semibold leading-8">{s.name}</h3>
                <p className="mt-2"><span className="text-sm text-muted">from </span><span className="font-display text-[32px] font-semibold leading-10">{money(s.price)}</span><span className="text-sm text-muted"> a month</span></p>
                <p className="mt-4 text-muted">{s.text}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"><GetStarted /><p className="text-sm text-subtle">Prices exclude VAT.</p></div>
        </Section>

        <Section id="faq" title="FAQ">
          <div className="border-t border-line">{FAQ.map((f) => <FaqItem key={f.q} {...f} />)}</div>
        </Section>
      </motion.main>
      <footer className="mt-8 border-t border-line">
        <div className={cn(wrap, "flex flex-wrap items-center justify-between gap-x-8 gap-y-6 py-8")}>
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {[...NAV, { to: "/signin", label: "Sign in" }].map((n) => <Link key={n.to} to={n.to} className="rounded-sm text-muted hover:text-fg">{n.label}</Link>)}
          </nav>
          <p className="w-full text-[13px] text-subtle">© 2026 Serverdone. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
