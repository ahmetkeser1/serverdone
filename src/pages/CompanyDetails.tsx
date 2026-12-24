import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CountrySelect } from "../components/CountrySelect";
import { SubmitButton, TextField } from "../components/form";
import { PageTitle } from "../components/PageTitle";
import { Button } from "../components/ui";
import { isEU } from "../lib/countries";
import { useFormErrors } from "../lib/hooks";
import { cn } from "../lib/utils";
import { emailError, normalizeVat, required, reverseCharge, vatError, vatSample } from "../lib/validation";
import { emptyCompany, useStore, type Company } from "../state/store";

const TEAM_SIZES = ["Just me", "2–10", "11–50", "50+"];

export function CompanyDetails() {
  const { draft, setDraft, createAccount } = useStore();
  const navigate = useNavigate();
  const c = draft.company ?? emptyCompany(draft.email);
  const tr = c.country === "TR", eu = isEU(c.country);

  const form = useFormErrors(() => ({
    company: required(c.name, "Type your company's name"),
    country: c.country ? undefined : "Choose a country from the list",
    vatId: eu ? vatError(c.country, c.vatId) : undefined,
    taxOffice: tr ? required(c.taxOffice, "Type your tax office, like Beşiktaş") : undefined,
    taxNumber: tr && !/^\d{10}$/.test(c.taxNumber) ? "The tax number has 10 digits" : undefined,
    street: required(c.street, "Type your street and number"),
    postalCode: required(c.postalCode, "Type your postal code"),
    city: required(c.city, "Type your city"),
    invoiceEmail: emailError(c.invoiceEmail),
  }));
  const set = (patch: Partial<Company>) => setDraft({ company: { ...c, ...patch } });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.checkAll()) return;
    createAccount({ company: { ...c, vatId: normalizeVat(c.vatId) } });
    navigate("/verify");
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <PageTitle title="About your company" lead="We put these details on your invoices.">About your company</PageTitle>

      <div className="space-y-6">
        <TextField id="company" label="Company name" autoComplete="organization" value={c.name} error={form.errors.company}
          onChange={(e) => { set({ name: e.target.value }); form.clear("company"); }} />
        <CountrySelect id="country" value={c.country} error={form.errors.country} onLeave={() => form.check("country")}
          onChange={(country) => {
            if (country !== c.country) set({ country, vatId: "", taxOffice: "", taxNumber: "", taxId: "" });
            form.clear("country", "vatId", "taxOffice", "taxNumber");
          }} />
        {eu && (
          <div className="space-y-2">
            <TextField id="vatId" label="VAT ID" autoComplete="off" placeholder={vatSample(c.country)} value={c.vatId} error={form.errors.vatId} hint="We check it in the EU VIES system"
              onChange={(e) => { set({ vatId: e.target.value }); form.clear("vatId"); }} onBlur={() => c.vatId && form.check("vatId")} />
            {reverseCharge(c.country, c.vatId) && (
              <p role="status" className="flex items-start gap-2 text-[13px] leading-5 text-success"><CheckCircle2 className="mt-0.5 size-4 shrink-0" />Reverse charge applies; invoices without German VAT</p>
            )}
          </div>
        )}
        {tr && (
          <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
            <TextField id="taxOffice" label="Tax office" autoComplete="off" value={c.taxOffice} error={form.errors.taxOffice}
              onChange={(e) => { set({ taxOffice: e.target.value }); form.clear("taxOffice"); }} />
            <TextField id="taxNumber" label="Tax number" inputMode="numeric" autoComplete="off" value={c.taxNumber} error={form.errors.taxNumber} hint="10 digits"
              onChange={(e) => { set({ taxNumber: e.target.value.replace(/\D/g, "").slice(0, 10) }); form.clear("taxNumber"); }} onBlur={() => c.taxNumber && form.check("taxNumber")} />
          </div>
        )}
        {c.country && !eu && !tr && (
          <TextField id="taxId" label="Tax ID (optional)" autoComplete="off" value={c.taxId} onChange={(e) => set({ taxId: e.target.value })} />
        )}
      </div>

      <fieldset className="space-y-6">
        <legend className="mb-4 font-display text-lg font-semibold">Billing address</legend>
        <TextField id="street" label="Street and number" autoComplete="street-address" value={c.street} error={form.errors.street}
          onChange={(e) => { set({ street: e.target.value }); form.clear("street"); }} />
        <div className="grid grid-cols-[2fr_3fr] gap-4">
          <TextField id="postalCode" label="Postal code" autoComplete="postal-code" value={c.postalCode} error={form.errors.postalCode}
            onChange={(e) => { set({ postalCode: e.target.value }); form.clear("postalCode"); }} />
          <TextField id="city" label="City" autoComplete="address-level2" value={c.city} error={form.errors.city}
            onChange={(e) => { set({ city: e.target.value }); form.clear("city"); }} />
        </div>
        <TextField id="invoiceEmail" type="email" label="Invoice e-mail" autoComplete="email" value={c.invoiceEmail} error={form.errors.invoiceEmail} hint="Invoices go here. Change it if someone else handles billing."
          onChange={(e) => { set({ invoiceEmail: e.target.value }); form.clear("invoiceEmail"); }} onBlur={() => c.invoiceEmail && form.check("invoiceEmail")} />
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Team size (optional)</legend>
        <div className="flex flex-wrap gap-2">
          {TEAM_SIZES.map((s) => {
            const on = c.teamSize === s;
            return (
              <button key={s} type="button" aria-pressed={on} onClick={() => set({ teamSize: on ? "" : s })}
                className={cn("h-10 cursor-pointer rounded-full border px-4 text-sm transition-colors", on ? "border-primary bg-primary-soft font-medium text-primary" : "border-line bg-surface text-muted hover:border-line-strong hover:text-fg")}>{s}</button>
            );
          })}
        </div>
      </fieldset>

      <div className="space-y-2">
        <SubmitButton>Continue</SubmitButton>
        <Button type="button" variant="ghost" size="lg" className="w-full" onClick={() => navigate("/signup/details")}>Back</Button>
      </div>
    </form>
  );
}
