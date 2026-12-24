import { useRef } from "react";
import { cn } from "../lib/utils";

export const CODE_LENGTH = 6;

/* Altı ayrı hane. Değer, boş haneleri "" olan dizidir. */
export function CodeInput({ value, onChange, onComplete, invalid, disabled, describedBy }: {
  value: string[]; onChange: (v: string[]) => void; onComplete: (code: string) => void; invalid?: boolean; disabled?: boolean; describedBy?: string;
}) {
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const focus = (i: number) => boxes.current[Math.min(Math.max(i, 0), CODE_LENGTH - 1)]?.focus();

  const put = (from: number, digits: string) => {
    const next = [...value];
    [...digits].slice(0, CODE_LENGTH - from).forEach((d, k) => { next[from + k] = d; });
    onChange(next);
    focus(from + digits.length);
    if (next.every(Boolean)) onComplete(next.join(""));
  };
  const type = (i: number, raw: string) => {
    let digits = raw.replace(/\D/g, "");
    if (!digits) { if (!raw) onChange(value.map((d, k) => (k === i ? "" : d))); return; }
    // Dolu kutuya yazınca eski rakam yenisiyle değişir.
    if (digits.length === 2 && value[i]) digits = digits.replace(value[i], "");
    put(digits.length === CODE_LENGTH ? 0 : i, digits);
  };
  const onKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !value[i] && i > 0) {
      e.preventDefault();
      onChange(value.map((d, k) => (k === i - 1 ? "" : d)));
      focus(i - 1);
    } else if (e.key === "ArrowLeft") { e.preventDefault(); focus(i - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); focus(i + 1); }
  };
  return (
    <div role="group" aria-label="6-digit code" className="grid grid-cols-6 gap-2">
      {value.map((d, i) => (
        <input key={i} id={`code-${i}`} ref={(el) => { boxes.current[i] = el; }} value={d} inputMode="numeric" autoComplete={i === 0 ? "one-time-code" : "off"} readOnly={disabled}
          aria-label={`Digit ${i + 1}`} aria-invalid={!!invalid} aria-describedby={describedBy}
          onFocus={(e) => e.target.select()} onChange={(e) => type(i, e.target.value)} onKeyDown={(e) => !disabled && onKeyDown(i, e)}
          onPaste={(e) => {
            e.preventDefault();
            const digits = e.clipboardData.getData("text").replace(/\D/g, "");
            if (digits && !disabled) put(digits.length >= CODE_LENGTH ? 0 : i, digits);
          }}
          className={cn("h-14 w-full min-w-0 rounded-xl border bg-surface text-center font-mono text-2xl font-medium outline-none transition focus:ring-4",
            invalid ? "border-danger-solid focus:ring-danger-solid/15" : "border-line focus:border-primary focus:ring-primary/15")} />
      ))}
    </div>
  );
}
