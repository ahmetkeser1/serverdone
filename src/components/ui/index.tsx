import * as DialogP from "@radix-ui/react-dialog";
import * as SwitchP from "@radix-ui/react-switch";
import { cva, type VariantProps } from "class-variance-authority";
import { Check, Copy, Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { forwardRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { cn, copy } from "../../lib/utils";

/* Düğme */
const btn = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-[background,color,box-shadow,transform] duration-150 active:scale-[.98] disabled:opacity-50 disabled:pointer-events-none select-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-fg hover:bg-primary-hover shadow-[0_8px_24px_-8px_rgba(29,91,232,.55)]",
        secondary: "bg-surface text-fg border border-line hover:bg-surface-hover hover:border-line-strong shadow-sd-sm",
        ghost: "text-muted hover:text-fg hover:bg-surface-hover",
        danger: "bg-danger-solid text-white hover:opacity-90",
        soft: "bg-primary-soft text-primary hover:brightness-95",
      },
      size: { sm: "h-8 px-3 text-[13px]", md: "h-10 px-4 text-sm", lg: "h-12 px-6 text-[15px]", icon: "size-9" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
/* Düğme görünümlü bağlantı */
export const ButtonLink = ({ className, variant, size, ...p }: LinkProps & VariantProps<typeof btn>) => (
  <Link className={cn(btn({ variant, size }), className)} {...p} />
);
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof btn> { loading?: boolean; }
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, loading, children, disabled, ...p }, ref) => (
  <button ref={ref} className={cn(btn({ variant, size }), className)} disabled={disabled || loading} {...p}>
    {loading && <Loader2 className="animate-spin" />}
    {children}
  </button>
));

/* Kart */
export const Card = ({ className, children, ...p }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("rounded-2xl border border-line bg-surface shadow-sd-sm", className)} {...p}>{children}</div>
);

/* Rozet */
const badge = cva("inline-flex items-center gap-1.5 rounded-full px-2.5 h-6 text-xs font-medium whitespace-nowrap", {
  variants: {
    tone: {
      neutral: "bg-surface-2 text-muted border border-line",
      success: "bg-success-soft text-success",
      warning: "bg-warning-soft text-warning",
      danger: "bg-danger-soft text-danger",
      info: "bg-primary-soft text-primary",
      accent: "bg-accent-soft text-accent-fg",
    },
  },
  defaultVariants: { tone: "neutral" },
});
export const Badge = ({ tone, className, children, dot }: VariantProps<typeof badge> & { className?: string; children: ReactNode; dot?: boolean }) => (
  <span className={cn(badge({ tone }), className)}>
    {dot && <span className="size-1.5 rounded-full bg-current" />}
    {children}
  </span>
);

/* Durum noktası */
export const StatusDot = ({ status, className }: { status: "ok" | "busy" | "warn" | "bad" | "off"; className?: string }) => {
  const c = { ok: "bg-success-solid", busy: "bg-primary", warn: "bg-warning-solid", bad: "bg-danger-solid", off: "bg-subtle" }[status];
  return (
    <span className={cn("relative inline-flex size-2.5", className)}>
      {(status === "busy" || status === "bad") && <span className={cn("absolute inset-0 rounded-full animate-ring", c)} />}
      <span className={cn("relative inline-flex size-2.5 rounded-full", c)} />
    </span>
  );
};

/* Alan */
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, ...p }, ref) => (
  <input ref={ref} className={cn("h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-[15px] text-fg placeholder:text-subtle outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15 aria-invalid:border-danger-solid aria-invalid:focus:ring-danger-solid/15", className)} {...p} />
));
export const Field = ({ label, hint, error, children, htmlFor }: { label: string; hint?: string; error?: string; children: ReactNode; htmlFor?: string }) => (
  <div className="space-y-2">
    <label htmlFor={htmlFor} className="block text-sm font-medium text-fg">{label}</label>
    {children}
    {error ? <p id={htmlFor && `${htmlFor}-note`} role="alert" className="text-[13px] leading-5 text-danger">{error}</p> : hint ? <p id={htmlFor && `${htmlFor}-note`} className="text-[13px] leading-5 text-subtle">{hint}</p> : null}
  </div>
);

/* Anahtar (switch) */
export const Switch = ({ checked, onCheckedChange, label }: { checked: boolean; onCheckedChange: (v: boolean) => void; label?: string }) => (
  <SwitchP.Root checked={checked} onCheckedChange={onCheckedChange} aria-label={label}
    className="relative h-6 w-10 shrink-0 rounded-full bg-line-strong transition data-[state=checked]:bg-primary">
    <SwitchP.Thumb className="block size-5 translate-x-0.5 rounded-full bg-white shadow transition data-[state=checked]:translate-x-[18px]" />
  </SwitchP.Root>
);

/* Pencere */
export function Dialog({ open, onOpenChange, title, description, children, className }: { open: boolean; onOpenChange: (v: boolean) => void; title: string; description?: string; children: ReactNode; className?: string }) {
  return (
    <DialogP.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogP.Portal forceMount>
            <DialogP.Overlay asChild><motion.div className="fixed inset-0 z-50 bg-scrim backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /></DialogP.Overlay>
            <DialogP.Content asChild aria-describedby={undefined}>
              <motion.div className={cn("fixed inset-0 z-50 m-auto h-fit max-h-[calc(100vh-32px)] w-[calc(100vw-32px)] max-w-lg overflow-y-auto rounded-3xl border border-line bg-surface p-8 shadow-sd-lg outline-none scrollbar-thin", className)}
                initial={{ opacity: 0, scale: .96, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .2, ease: [.2, 0, 0, 1] }}>
                <div className="mb-6 pr-8">
                  <DialogP.Title className="font-display text-2xl font-semibold">{title}</DialogP.Title>
                  {description && <DialogP.Description className="mt-2 text-muted">{description}</DialogP.Description>}
                </div>
                {children}
                <DialogP.Close className="absolute right-5 top-5 rounded-lg p-2 text-subtle hover:bg-surface-hover hover:text-fg" aria-label="Close"><X className="size-5" /></DialogP.Close>
              </motion.div>
            </DialogP.Content>
          </DialogP.Portal>
        )}
      </AnimatePresence>
    </DialogP.Root>
  );
}

/* Yandan açılan panel */
export function Sheet({ open, onOpenChange, title, subtitle, children, footer }: { open: boolean; onOpenChange: (v: boolean) => void; title: string; subtitle?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <DialogP.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogP.Portal forceMount>
            <DialogP.Overlay asChild><motion.div className="fixed inset-0 z-50 bg-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /></DialogP.Overlay>
            <DialogP.Content asChild aria-describedby={undefined}>
              <motion.div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[720px] flex-col border-l border-line bg-surface shadow-sd-lg outline-none"
                initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: .32, ease: [.2, 0, 0, 1] }}>
                <div className="flex items-start justify-between gap-4 border-b border-line px-8 py-6">
                  <div><DialogP.Title className="font-display text-xl font-semibold">{title}</DialogP.Title>{subtitle && <div className="mt-1 text-sm text-muted">{subtitle}</div>}</div>
                  <DialogP.Close className="rounded-lg p-2 text-subtle hover:bg-surface-hover hover:text-fg" aria-label="Close"><X className="size-5" /></DialogP.Close>
                </div>
                <div className="flex-1 overflow-y-auto scrollbar-thin px-8 py-8">{children}</div>
                {footer && <div className="flex items-center justify-between gap-4 border-t border-line px-8 py-5">{footer}</div>}
              </motion.div>
            </DialogP.Content>
          </DialogP.Portal>
        )}
      </AnimatePresence>
    </DialogP.Root>
  );
}

/* Kopyalanabilir satır */
export function CopyRow({ value, mono = true, display, className }: { value: string; mono?: boolean; display?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className={cn("flex h-11 items-center gap-2 rounded-xl bg-surface-2 border border-line pl-3.5 pr-1.5", className)}>
      <span className={cn("min-w-0 flex-1 truncate text-sm", mono && "font-mono")}>{display ?? value}</span>
      <Button size="sm" variant="ghost" onClick={() => { copy(value); setDone(true); setTimeout(() => setDone(false), 1400); }}>
        {done ? <Check className="text-success" /> : <Copy />}{done ? "Copied" : "Copy"}
      </Button>
    </div>
  );
}

/* Seçim kartı (radio) */
export function ChoiceCard({ selected, onClick, icon, title, text, badge: b, className, disabled }: { selected: boolean; onClick: () => void; icon?: ReactNode; title: string; text?: string; badge?: ReactNode; className?: string; disabled?: boolean }) {
  // Radyo grubu davranışı: ok tuşları gruptaki komşu karta geçer ve onu seçer.
  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const all = [...(e.currentTarget.closest("[role=radiogroup]")?.querySelectorAll<HTMLButtonElement>("[role=radio]:not(:disabled)") ?? [])];
    const next = all[(all.indexOf(e.currentTarget) + dir + all.length) % all.length];
    next?.focus();
    next?.click();
  };
  return (
    <button type="button" role="radio" aria-checked={selected} onClick={onClick} onKeyDown={onKeyDown} disabled={disabled}
      className={cn("group relative flex w-full items-start gap-4 rounded-2xl border bg-surface p-5 text-left transition-all duration-150 hover:border-line-strong hover:shadow-sd-sm disabled:opacity-50",
        selected ? "border-primary ring-4 ring-primary/12 shadow-sd-sm" : "border-line", className)}>
      {icon && <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors [&_svg]:size-5", selected ? "bg-primary text-white" : "bg-surface-2 text-primary")}>{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2 font-medium text-fg">{title}{b}</span>
        {text && <span className="mt-1 block text-sm text-muted">{text}</span>}
      </span>
      <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition", selected ? "border-primary bg-primary" : "border-line-strong")}>
        {selected && <Check className="size-3 text-white" strokeWidth={3} />}
      </span>
    </button>
  );
}

export const Segmented = <T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) => (
  <div className="inline-flex rounded-xl border border-line bg-surface-2 p-1">
    {options.map((o) => (
      <button key={o.value} onClick={() => onChange(o.value)} className={cn("relative h-8 rounded-lg px-3 text-[13px] font-medium transition", value === o.value ? "text-fg" : "text-muted hover:text-fg")}>
        {value === o.value && <motion.span layoutId={`seg-${options.map((x) => x.value).join("")}`} className="absolute inset-0 rounded-lg bg-surface shadow-sd-sm" transition={{ duration: .2 }} />}
        <span className="relative">{o.label}</span>
      </button>
    ))}
  </div>
);
