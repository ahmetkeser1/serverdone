import { useState } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";
import { PasswordField, SubmitButton } from "../components/form";
import { PageTitle } from "../components/PageTitle";
import { ButtonLink } from "../components/ui";
import { useFormErrors } from "../lib/hooks";
import { passwordError } from "../lib/validation";
import { useStore } from "../state/store";

export function ResetPassword() {
  const { resetEmail, hasAccount, resetPassword, signOut } = useStore();
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [done, setDone] = useState(false);
  const form = useFormErrors(() => ({
    password: passwordError(password),
    repeat: !repeat ? "Type the password again" : repeat === password ? undefined : "The two passwords don't match",
  }));

  if (done) return <Navigate to="/signin" replace />;
  if (!hasAccount(resetEmail)) {
    return (
      <div className="space-y-8">
        <PageTitle title="Link not valid" lead="Reset links work once and expire after a while. Ask for a new one.">This link doesn't work anymore</PageTitle>
        <ButtonLink to="/forgot" size="lg" className="w-full">Send a new link</ButtonLink>
      </div>
    );
  }
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.checkAll()) return;
    setDone(true);
    signOut(); // yeni parolayla yeniden girilir
    resetPassword(password);
    toast.success("Your password is changed. Sign in with the new one.");
  };
  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <PageTitle title="Set a new password" lead={<>For <strong className="break-all font-medium text-fg">{resetEmail}</strong></>}>Set a new password</PageTitle>
      <div className="space-y-6">
        <PasswordField id="password" label="New password" autoComplete="new-password" rules value={password} error={form.errors.password}
          onChange={(e) => { setPassword(e.target.value); form.clear("password", "repeat"); }} onBlur={() => password && form.check("password")} />
        <PasswordField id="repeat" label="Repeat new password" autoComplete="new-password" value={repeat} error={form.errors.repeat}
          onChange={(e) => { setRepeat(e.target.value); form.clear("repeat"); }} onBlur={() => repeat && form.check("repeat")} />
      </div>
      <SubmitButton>Save new password</SubmitButton>
    </form>
  );
}
