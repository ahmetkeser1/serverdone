import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Checkbox, PasswordField, SocialButtons, SubmitButton, TextButton, TextField, providerName, textLink } from "../components/form";
import { PageTitle } from "../components/PageTitle";
import { Button } from "../components/ui";
import { useFormErrors } from "../lib/hooks";
import { emailError, passwordError, required } from "../lib/validation";
import { SOCIAL_PROFILE, hash, useStore, type Provider } from "../state/store";

const soon = () => toast("Coming next in the prototype");

export function YourDetails() {
  const { draft, setDraft, emailTaken, createAccount } = useStore();
  const navigate = useNavigate();
  const social = draft.provider !== "email";

  const form = useFormErrors(() => ({
    name: required(draft.name, "Type your full name"),
    email: emailError(draft.email) ?? (emailTaken(draft.email) ? "This e-mail already has an account. Sign in instead, or use another e-mail." : undefined),
    password: social ? undefined : passwordError(draft.password),
    terms: draft.terms ? undefined : "Agree to the Terms and the Privacy Policy to continue",
  }));

  // Fatura e-postası varsayılan olarak hesap e-postasını izler.
  const setEmail = (email: string, rest: Partial<typeof draft> = {}) =>
    setDraft({ ...rest, email, company: draft.company && draft.company.invoiceEmail === draft.email ? { ...draft.company, invoiceEmail: email } : draft.company });
  const pick = (provider: Provider) => { setEmail(SOCIAL_PROFILE.email, { provider, name: SOCIAL_PROFILE.name, password: "" }); form.clear("name", "email", "password"); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.checkAll()) return;
    const patch = { detailsDone: true, passwordHash: social ? null : hash(draft.password) };
    if (draft.type === "company") { setDraft(patch); navigate("/signup/company"); }
    else { createAccount(patch); navigate("/verify"); }
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <PageTitle title="Your details" lead={draft.type === "company" ? "You'll be the owner of the company account." : undefined}>Your details</PageTitle>
      {social ? (
        <div className="flex flex-wrap items-center justify-between gap-x-4 rounded-xl bg-primary-soft px-4 py-3 text-sm">
          <span>Connected with {providerName[draft.provider]}. No password needed.</span>
          <TextButton onClick={() => { setEmail("", { provider: "email", name: "" }); form.clear("name", "email"); }}>Use e-mail instead</TextButton>
        </div>
      ) : <SocialButtons onPick={pick} />}
      <TextField id="name" label="Full name" autoComplete="name" value={draft.name} error={form.errors.name}
        onChange={(e) => { setDraft({ name: e.target.value }); form.clear("name"); }} />
      <TextField id="email" type="email" label={draft.type === "company" ? "Work e-mail" : "E-mail"} autoComplete="email" value={draft.email} error={form.errors.email}
        readOnly={social} hint={social ? `Comes from your ${providerName[draft.provider]} account` : undefined}
        onChange={(e) => { setEmail(e.target.value); form.clear("email"); }} onBlur={() => draft.email && form.check("email")} />
      {!social && (
        <PasswordField id="password" label="Password" autoComplete="new-password" rules value={draft.password} error={form.errors.password}
          onChange={(e) => { setDraft({ password: e.target.value }); form.clear("password"); }} onBlur={() => draft.password && form.check("password")} />
      )}
      <div className="space-y-2">
        <Checkbox id="terms" checked={draft.terms} error={form.errors.terms} onChange={(e) => { setDraft({ terms: e.target.checked }); form.clear("terms"); }}>
          I agree to the <TextButton onClick={soon}>Terms</TextButton> and the <TextButton onClick={soon}>Privacy Policy</TextButton>
        </Checkbox>
        <Checkbox id="marketing" checked={draft.marketing} onChange={(e) => setDraft({ marketing: e.target.checked })}>Send me product news by e-mail. Optional.</Checkbox>
      </div>
      <div className="space-y-2 pt-2">
        <SubmitButton>{draft.type === "company" ? "Continue" : "Create account"}</SubmitButton>
        <Button type="button" variant="ghost" size="lg" className="w-full" onClick={() => navigate("/signup")}>Back</Button>
      </div>
      <p className="text-center text-sm text-muted">Already have an account? <Link to="/signin" className={textLink}>Sign in</Link></p>
    </form>
  );
}
