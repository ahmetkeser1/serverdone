import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Checkbox, FormAlert, PasswordField, PrototypeHint, SocialButtons, SubmitButton, TextField, textLink } from "../components/form";
import { PageTitle } from "../components/PageTitle";
import { useCountdown, useFormErrors } from "../lib/hooks";
import { wait } from "../lib/utils";
import { emailError, required } from "../lib/validation";
import { DEMO, useStore, type Provider, type SignInResult } from "../state/store";

export function SignIn() {
  const { signIn, signInWith, lockedUntil } = useStore();
  const navigate = useNavigate();
  const demo = useSearchParams()[0].has("demo"); // prototip paneli: demo hesapla doldur
  const [email, setEmail] = useState(demo ? DEMO.email : "");
  const [password, setPassword] = useState(demo ? DEMO.password : "");
  const [keep, setKeep] = useState(true);
  const [wrong, setWrong] = useState(false);
  const [loading, setLoading] = useState(false);
  const left = useCountdown(lockedUntil);
  const locked = left > 0;

  const form = useFormErrors(() => ({ email: emailError(email), password: required(password, "Type your password") }));

  // "ok" durumunda oturum açılır; AuthLayout kullanıcıyı /welcome ekranına yönlendirir.
  const run = async (attempt: () => SignInResult) => {
    if (loading) return;
    setWrong(false);
    setLoading(true);
    await wait(500);
    setLoading(false);
    const result = attempt();
    if (result === "unverified") navigate("/verify");
    if (result === "wrong") { setWrong(true); document.getElementById("password")?.focus(); }
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locked && form.checkAll()) void run(() => signIn(email, password, keep));
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <PageTitle title="Sign in">Sign in</PageTitle>
      <SocialButtons onPick={(p: Provider) => void run(() => signInWith(p, keep))} />
      {locked ? <FormAlert>Too many tries. Wait a minute, or <Link to="/forgot" className="font-medium underline underline-offset-4">reset your password</Link>.</FormAlert>
        : wrong && <FormAlert>E-mail or password isn't right</FormAlert>}
      <TextField id="email" type="email" label="E-mail" autoComplete="username" value={email} error={form.errors.email}
        onChange={(e) => { setEmail(e.target.value); form.clear("email"); }} onBlur={() => email && form.check("email")} />
      <PasswordField id="password" label="Password" autoComplete="current-password" value={password} error={form.errors.password}
        onChange={(e) => { setPassword(e.target.value); form.clear("password"); }} />
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
        <Checkbox id="keep" checked={keep} onChange={(e) => setKeep(e.target.checked)}>Keep me signed in</Checkbox>
        <Link to="/forgot" className={textLink}>Forgot password?</Link>
      </div>
      <SubmitButton loading={loading} disabled={locked}>{locked ? `Try again in ${left} s` : "Sign in"}</SubmitButton>
      <p className="text-center text-sm text-muted">New to Serverdone? <Link to="/signup" className={textLink}>Create an account</Link></p>
      <PrototypeHint note={DEMO.email} onClick={() => { setEmail(DEMO.email); setPassword(DEMO.password); setWrong(false); form.clear("email", "password"); }}>Use the demo account</PrototypeHint>
    </form>
  );
}
