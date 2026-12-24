import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PrototypeHint, SubmitButton, TextButton, TextField, textLink } from "../components/form";
import { PageTitle } from "../components/PageTitle";
import { useFormErrors } from "../lib/hooks";
import { wait } from "../lib/utils";
import { emailError } from "../lib/validation";
import { useStore } from "../state/store";

export function ForgotPassword() {
  const { requestReset } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const form = useFormErrors(() => ({ email: emailError(email) }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || !form.checkAll()) return;
    setLoading(true);
    await wait(500);
    setLoading(false);
    requestReset(email);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="space-y-8">
        <PageTitle title="Check your e-mail">Check your e-mail</PageTitle>
        {/* Hesap olsa da olmasa da aynı mesaj: kimin hesabı olduğu dışarı sızmaz. */}
        <p role="status" className="!mt-2 text-muted">If an account exists for <strong className="break-all font-medium text-fg">{email.trim()}</strong>, we sent a reset link.</p>
        <PrototypeHint note="no real e-mail is sent" onClick={() => navigate("/reset")}>Open the reset link</PrototypeHint>
        <p className="text-center text-sm text-muted"><TextButton onClick={() => setSent(false)}>Use another e-mail</TextButton> or <Link to="/signin" className={textLink}>go back to sign in</Link></p>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <PageTitle title="Forgot your password?" lead="Type your e-mail and we'll send you a link to set a new one.">Forgot your password?</PageTitle>
      <TextField id="email" type="email" label="E-mail" autoComplete="username" value={email} error={form.errors.email}
        onChange={(e) => { setEmail(e.target.value); form.clear("email"); }} onBlur={() => email && form.check("email")} />
      <div className="space-y-6">
        <SubmitButton loading={loading}>Send reset link</SubmitButton>
        <p className="text-center text-sm"><Link to="/signin" className={textLink}>Back to sign in</Link></p>
      </div>
    </form>
  );
}
