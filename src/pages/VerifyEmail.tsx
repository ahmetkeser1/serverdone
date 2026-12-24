import { useState } from "react";
import { toast } from "sonner";
import { CODE_LENGTH, CodeInput } from "../components/CodeInput";
import { PrototypeHint, SubmitButton, TextButton, TextField } from "../components/form";
import { PageTitle } from "../components/PageTitle";
import { Dialog } from "../components/ui";
import { useCountdown, useFormErrors } from "../lib/hooks";
import { wait } from "../lib/utils";
import { emailError } from "../lib/validation";
import { TEST_CODE, useStore } from "../state/store";

const RESEND_MS = 30_000;
const empty = () => Array<string>(CODE_LENGTH).fill("");

export function VerifyEmail() {
  const { pendingEmail, verify, changePendingEmail } = useStore();
  const [code, setCode] = useState(empty);
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [resendAt, setResendAt] = useState(() => Date.now() + RESEND_MS);
  const [editing, setEditing] = useState(false);
  const left = useCountdown(resendAt);

  const check = async (value: string) => {
    if (loading) return;
    if (value.length < CODE_LENGTH) { setError("Type all 6 digits"); document.getElementById(`code-${value.length}`)?.focus(); return; }
    setLoading(true);
    await wait(500);
    setLoading(false);
    // Doğru kod oturumu açar; AuthLayout kullanıcıyı /welcome ekranına yönlendirir.
    if (!verify(value)) { setError("That code isn't right"); document.getElementById("code-0")?.focus(); }
  };
  const restart = () => { setCode(empty()); setError(undefined); setResendAt(Date.now() + RESEND_MS); };

  return (
    <>
      <form onSubmit={(e) => { e.preventDefault(); void check(code.join("")); }} noValidate className="space-y-8">
        <PageTitle title="Verify your e-mail" lead={<>We sent a 6-digit code to <strong className="break-all font-medium text-fg">{pendingEmail}</strong>. <TextButton onClick={() => setEditing(true)}>Change e-mail</TextButton></>}>Verify your e-mail</PageTitle>
        <div className="space-y-2">
          <CodeInput value={code} onChange={(v) => { setCode(v); setError(undefined); }} onComplete={check} invalid={!!error} disabled={loading} describedBy={error ? "code-note" : undefined} />
          {error && <p id="code-note" role="alert" className="text-[13px] leading-5 text-danger">{error}</p>}
        </div>
        <div className="space-y-6">
          <SubmitButton loading={loading}>Verify</SubmitButton>
          <p className="text-center text-sm text-muted">
            No e-mail yet? Check your spam folder.{" "}
            <TextButton disabled={left > 0} onClick={() => { restart(); toast.success("We sent a new code"); }}>{left > 0 ? `Resend code in ${left} s` : "Resend code"}</TextButton>
          </p>
          <PrototypeHint note="no real e-mail is sent" onClick={() => { setError(undefined); setCode([...TEST_CODE]); void check(TEST_CODE); }}>Fill in a test code</PrototypeHint>
        </div>
      </form>
      <Dialog open={editing} onOpenChange={setEditing} title="Change e-mail" description="We'll send a new code to this address.">
        <ChangeEmail onSave={(email) => { changePendingEmail(email); restart(); setEditing(false); toast.success("We sent a new code"); }} />
      </Dialog>
    </>
  );
}

function ChangeEmail({ onSave }: { onSave: (email: string) => void }) {
  const { pendingEmail, emailTaken } = useStore();
  const [email, setEmail] = useState(pendingEmail ?? "");
  const form = useFormErrors(() => ({ newEmail: emailError(email) ?? (emailTaken(email) ? "This e-mail already has an account" : undefined) }));
  return (
    <form noValidate className="space-y-6" onSubmit={(e) => { e.preventDefault(); if (form.checkAll()) onSave(email); }}>
      <TextField id="newEmail" type="email" label="E-mail" autoComplete="email" value={email} error={form.errors.newEmail} onChange={(e) => { setEmail(e.target.value); form.clear("newEmail"); }} />
      <SubmitButton>Send a new code</SubmitButton>
    </form>
  );
}
