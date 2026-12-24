/* Kitteki Input ve Field üzerine kurulu form parçaları. */
import { AlertCircle, Check, Circle, Eye, EyeOff } from "lucide-react";
import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/utils";
import { PASSWORD_RULES } from "../lib/validation";
import type { Provider } from "../state/store";
import { Button, Field, Input } from "./ui";

type InputProps = InputHTMLAttributes<HTMLInputElement>;
interface FieldProps extends InputProps { id: string; label: string; error?: string; hint?: string }

export function TextField({ label, error, hint, ...input }: FieldProps) {
  return (
    <Field label={label} error={error} hint={hint} htmlFor={input.id}>
      <Input {...input} aria-invalid={!!error} aria-describedby={error || hint ? `${input.id}-note` : undefined} />
    </Field>
  );
}

/* rules: canlı kural listesini gösterir (yeni parola belirlenirken). */
export function PasswordField({ label, error, rules, ...input }: FieldProps & { rules?: boolean }) {
  const [shown, setShown] = useState(false);
  const value = String(input.value ?? "");
  const describedBy = [error && `${input.id}-note`, rules && `${input.id}-rules`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="space-y-2">
      <Field label={label} error={error} htmlFor={input.id}>
        <div className="relative">
          <Input {...input} type={shown ? "text" : "password"} aria-invalid={!!error} aria-describedby={describedBy} className="pr-12" />
          <button type="button" onClick={() => setShown(!shown)} aria-label={shown ? "Hide password" : "Show password"} aria-pressed={shown}
            className="absolute inset-y-0 right-1 my-auto flex size-9 items-center justify-center rounded-xl text-subtle hover:text-fg">
            {shown ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </Field>
      {rules && (
        <ul id={`${input.id}-rules`} className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] leading-5">
          {PASSWORD_RULES.map((r) => {
            const ok = r.test(value);
            return (
              <li key={r.id} className={cn("flex items-center gap-1.5 transition-colors", ok ? "text-success" : "text-subtle")}>
                {ok ? <Check className="size-3.5" strokeWidth={3} /> : <Circle className="size-3.5" />}
                {r.label}<span className="sr-only">{ok ? " (met)" : " (not met)"}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function Checkbox({ children, error, ...input }: InputProps & { id: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted">
        <input type="checkbox" {...input} aria-invalid={!!error} aria-describedby={error ? `${input.id}-note` : undefined} className="mt-1 size-4 shrink-0 cursor-pointer accent-primary" />
        <span>{children}</span>
      </label>
      {error && <p id={`${input.id}-note`} role="alert" className="mt-1 pl-7 text-[13px] leading-5 text-danger">{error}</p>}
    </div>
  );
}

export const FormAlert = ({ children }: { children: ReactNode }) => (
  <div role="alert" className="flex items-start gap-3 rounded-xl bg-danger-soft px-4 py-3 text-sm leading-6 text-danger">
    <AlertCircle className="mt-1 size-4 shrink-0" /><div>{children}</div>
  </div>
);

export const TextButton = ({ className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" className={cn(textLink, "disabled:cursor-default disabled:text-subtle disabled:no-underline", className)} {...p} />
);
export const textLink = "cursor-pointer rounded-sm font-medium text-primary underline-offset-4 hover:underline";

/* Ürün metninden ayrı dursun diye kesik çerçeveli prototip kısayolu. */
export const PrototypeHint = ({ note, children, onClick }: { note: string; children: ReactNode; onClick: () => void }) => (
  <div className="flex flex-wrap items-center justify-between gap-x-4 rounded-xl border border-dashed border-line-strong px-4 py-2 text-[13px] text-subtle">
    <span>Prototype · {note}</span><TextButton onClick={onClick}>{children}</TextButton>
  </div>
);

/* Gönder düğmesi: basılınca odak alandan çıkmaz; hata satırı belirip düğmeyi imlecin altından kaydırmaz. */
export const keepFocus = (e: React.MouseEvent) => e.preventDefault();
export const SubmitButton = ({ children, ...p }: React.ComponentProps<typeof Button>) => (
  <Button type="submit" size="lg" className="w-full" onMouseDown={keepFocus} {...p}>{children}</Button>
);

/* Marka simgeleri (lucide marka simgesi içermiyor) */
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
  </svg>
);
const GitHubIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

export const providerName = { google: "Google", github: "GitHub", email: "e-mail" } satisfies Record<Provider, string>;

export function SocialButtons({ onPick }: { onPick: (p: "google" | "github") => void }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-2 sm:grid-cols-2">
        <Button type="button" variant="secondary" size="lg" className="px-4 text-sm" onMouseDown={keepFocus} onClick={() => onPick("google")}><GoogleIcon />Continue with Google</Button>
        <Button type="button" variant="secondary" size="lg" className="px-4 text-sm" onMouseDown={keepFocus} onClick={() => onPick("github")}><GitHubIcon />Continue with GitHub</Button>
      </div>
      <div className="flex items-center gap-4 text-[13px] text-subtle"><span className="h-px flex-1 bg-line" />or with e-mail<span className="h-px flex-1 bg-line" /></div>
    </div>
  );
}
