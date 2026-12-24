import type { ReactNode } from "react";
import { countryName, isEU } from "../lib/countries";
import { normalizeVat, reverseCharge } from "../lib/validation";
import { emptyCompany, useStore } from "../state/store";
import { Logo } from "./Art";
import { Badge } from "./ui";

const Line = ({ value, placeholder }: { value: string; placeholder: string }) => (
  <span className={`block break-words ${value ? "" : "text-subtle"}`}>{value || placeholder}</span>
);
const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex justify-between gap-4"><dt className="shrink-0 text-subtle">{label}</dt><dd className="min-w-0 break-words text-right">{children}</dd></div>
);

/* Şirket formundaki bilgilerin faturada nasıl duracağını canlı gösterir. */
export function InvoicePreview() {
  const { draft } = useStore();
  const c = draft.company ?? emptyCompany(draft.email);
  const cityLine = [c.postalCode, c.city].filter((s) => s.trim()).join(" ");
  return (
    <section aria-label="Invoice preview" className="w-full max-w-[400px] rounded-2xl bg-surface p-6 text-sm text-fg shadow-sd-lg">
      <div className="flex items-center justify-between gap-4"><Logo /><Badge>Preview</Badge></div>
      <div className="mt-8">
        <p className="text-[13px] text-subtle">Invoice to</p>
        <p className={`mt-1 break-words font-display text-lg font-semibold leading-6 ${c.name ? "" : "text-subtle"}`}>{c.name || "Company name"}</p>
        <div className="mt-1 text-muted">
          <Line value={c.street} placeholder="Street and number" />
          <Line value={cityLine} placeholder="Postal code and city" />
          <Line value={c.country && countryName(c.country)} placeholder="Country" />
        </div>
      </div>
      <dl className="mt-6 space-y-2 border-t border-line pt-6">
        {c.country === "TR" ? (
          <>
            <Row label="Tax office">{c.taxOffice || "—"}</Row>
            <Row label="Tax number"><span className="font-mono">{c.taxNumber || "—"}</span></Row>
          </>
        ) : isEU(c.country) ? (
          <Row label="VAT ID"><span className="font-mono">{normalizeVat(c.vatId) || "—"}</span></Row>
        ) : (
          <Row label="Tax ID"><span className="font-mono">{c.taxId || "—"}</span></Row>
        )}
        <Row label="Sent to">{c.invoiceEmail || "—"}</Row>
        {reverseCharge(c.country, c.vatId) && <Row label="VAT">Reverse charge</Row>}
      </dl>
    </section>
  );
}
