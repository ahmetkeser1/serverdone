import { motion } from "motion/react";
import { Link, Navigate } from "react-router-dom";
import { toast } from "sonner";
import { IsoServer, Logo } from "../components/Art";
import { TextButton } from "../components/form";
import { PageTitle } from "../components/PageTitle";
import { ThemeToggle } from "../components/ThemeToggle";
import { Button } from "../components/ui";
import { useStore } from "../state/store";

export function Welcome() {
  const { user, signOut } = useStore();
  if (!user) return <Navigate to="/signin" replace />;
  return (
    <div className="bg-grid flex min-h-[calc(100dvh-32px)] flex-col px-4 py-6 sm:px-8">
      <header className="flex items-center justify-between">
        <Link to="/" aria-label="Serverdone home" className="flex"><Logo /></Link>
        <ThemeToggle />
      </header>
      <motion.main initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="mx-auto flex w-full max-w-[440px] flex-1 flex-col items-center justify-center gap-8 py-12 text-center">
        <IsoServer badge="check" className="w-56" />
        <PageTitle title="Account ready" lead={user.company ? <><strong className="font-medium text-fg">{user.company.name}</strong><br />You can invite your team later</> : undefined}>
          Your account is ready, {user.name.split(/\s+/)[0]}
        </PageTitle>
        <div className="flex w-full flex-col items-center gap-4">
          <Button size="lg" className="w-full" onClick={() => toast("Coming next in the prototype")}>Build your first server</Button>
          <TextButton className="text-sm" onClick={signOut}>Sign out</TextButton>
        </div>
      </motion.main>
    </div>
  );
}
