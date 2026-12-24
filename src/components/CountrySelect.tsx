import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { countryName, searchCountries } from "../lib/countries";
import { cn } from "../lib/utils";
import { Field, Input } from "./ui";

/* Aranabilir ülke listesi (ARIA combobox: ok tuşları, Enter, Escape). */
export function CountrySelect({ id, value, onChange, onLeave, error }: { id: string; value: string; onChange: (code: string) => void; onLeave: () => void; error?: string }) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState<string | null>(null); // null: henüz yazılmadı, seçili ülke görünür
  const [active, setActive] = useState(0);

  const groups = searchCountries(query ?? "");
  const flat = groups.flatMap((g) => g.items);
  const optionId = (code: string) => `${listId}-${code}`;
  const current = flat[active];

  useEffect(() => {
    if (open && current) document.getElementById(optionId(current.code))?.scrollIntoView({ block: "nearest" });
  });

  const openList = () => { setOpen(true); setActive(Math.max(0, flat.findIndex((c) => c.code === value))); };
  const choose = (code: string) => { onChange(code); setQuery(null); setOpen(false); };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openList();
      if (flat.length) setActive((active + (e.key === "ArrowDown" ? 1 : -1) + flat.length) % flat.length);
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      if (current) choose(current.code);
    } else if (e.key === "Escape" && open) {
      setOpen(false);
      setQuery(null);
    }
  };
  const onBlur = () => {
    setOpen(false);
    // Aramayı tek ülkeye indirip alandan çıkan kullanıcı için onu seçer.
    if (query?.trim() && flat.length === 1) return choose(flat[0].code);
    const typed = query?.trim();
    setQuery(null);
    if (typed && !value) onLeave();
  };

  return (
    <Field label="Country" error={error} htmlFor={id}>
      <div className="relative">
        <Input id={id} role="combobox" autoComplete="off" aria-expanded={open} aria-controls={listId} aria-autocomplete="list" className="pr-12"
          aria-activedescendant={open && current ? optionId(current.code) : undefined} aria-invalid={!!error} aria-describedby={error ? `${id}-note` : undefined}
          placeholder="Search for a country" value={query ?? (value ? countryName(value) : "")}
          onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
          onFocus={(e) => e.target.select()} onClick={() => !open && openList()} onKeyDown={onKeyDown} onBlur={onBlur} />
        <ChevronDown className="pointer-events-none absolute inset-y-0 right-3.5 my-auto size-4 text-subtle" />
        {open && (
          <div id={listId} role="listbox" aria-label="Countries" onMouseDown={(e) => e.preventDefault()}
            className="scrollbar-thin absolute inset-x-0 top-full z-20 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-line bg-surface p-2 shadow-sd-md">
            {groups.map((g) => (
              <div key={g.label} role="group" aria-label={g.label} className="not-first:mt-2">
                <p aria-hidden="true" className="px-2 py-1 text-xs font-medium text-subtle">{g.label}</p>
                {g.items.map((c) => (
                  <div key={c.code} id={optionId(c.code)} role="option" aria-selected={c.code === value} onClick={() => choose(c.code)} onMouseMove={() => { const i = flat.indexOf(c); if (i !== active) setActive(i); }}
                    className={cn("flex min-h-10 cursor-pointer items-center justify-between gap-2 rounded-xl px-2 text-sm", c === current && "bg-surface-hover")}>
                    {c.name}{c.code === value && <Check className="size-4 text-primary" />}
                  </div>
                ))}
              </div>
            ))}
            {!flat.length && <p className="px-2 py-2 text-sm text-muted">No country matches “{query}”. Check the spelling.</p>}
          </div>
        )}
      </div>
    </Field>
  );
}
