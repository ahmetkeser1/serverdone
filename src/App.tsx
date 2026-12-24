import { MotionConfig } from "motion/react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthLayout } from "./components/AuthLayout";
import { PrototypeBar, PrototypePanel } from "./components/PrototypePanel";
import { AccountType } from "./pages/AccountType";
import { CompanyDetails } from "./pages/CompanyDetails";
import { ForgotPassword } from "./pages/ForgotPassword";
import { Landing } from "./pages/Landing";
import { ResetPassword } from "./pages/ResetPassword";
import { SignIn } from "./pages/SignIn";
import { VerifyEmail } from "./pages/VerifyEmail";
import { Welcome } from "./pages/Welcome";
import { YourDetails } from "./pages/YourDetails";
import { StoreProvider } from "./state/store";
import { ThemeProvider, useTheme } from "./state/theme";

const toastColors = { "--normal-bg": "var(--sd-surface)", "--normal-text": "var(--sd-fg)", "--normal-border": "var(--sd-line)", fontFamily: "var(--font-sans)" } as React.CSSProperties;
const Notifications = () => <Toaster theme={useTheme().resolved} position="bottom-center" style={toastColors} />;

export function App() {
  return (
    <ThemeProvider>
      <StoreProvider>
        <MotionConfig reducedMotion="user">
          <PrototypeBar />
          <HashRouter>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route element={<AuthLayout />}>
                <Route path="/signup" element={<AccountType />} />
                <Route path="/signup/details" element={<YourDetails />} />
                <Route path="/signup/company" element={<CompanyDetails />} />
                <Route path="/verify" element={<VerifyEmail />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/forgot" element={<ForgotPassword />} />
                <Route path="/reset" element={<ResetPassword />} />
              </Route>
              <Route path="/welcome" element={<Welcome />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <PrototypePanel />
          </HashRouter>
          <Notifications />
        </MotionConfig>
      </StoreProvider>
    </ThemeProvider>
  );
}
