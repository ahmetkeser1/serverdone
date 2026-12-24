import { Building2, User } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FormAlert, SubmitButton, textLink } from "../components/form";
import { PageTitle } from "../components/PageTitle";
import { ChoiceCard } from "../components/ui";
import { useStore } from "../state/store";

export function AccountType() {
  const { draft, setDraft } = useStore();
  const navigate = useNavigate();
  const [warn, setWarn] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.type) navigate("/signup/details");
    else setWarn(true);
  };
  const pick = (type: "individual" | "company") => { setDraft({ type }); setWarn(false); };
  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <PageTitle title="Create your account" lead={<span id="type-question">Who is this account for?</span>}>Create your account</PageTitle>
      <div role="radiogroup" aria-labelledby="type-question" className="space-y-4">
        <ChoiceCard selected={draft.type === "individual"} onClick={() => pick("individual")} icon={<User />} title="Individual" text="For you, a freelancer or a side project. Invoices in your name." />
        <ChoiceCard selected={draft.type === "company"} onClick={() => pick("company")} icon={<Building2 />} title="Company" text="For a business. Invoices with your company details and VAT ID; invite your team." />
      </div>
      {warn && <FormAlert>Choose Individual or Company to continue</FormAlert>}
      <div className="space-y-6">
        <SubmitButton>Continue</SubmitButton>
        <p className="text-center text-sm text-muted">Already have an account? <Link to="/signin" className={textLink}>Sign in</Link></p>
      </div>
    </form>
  );
}
