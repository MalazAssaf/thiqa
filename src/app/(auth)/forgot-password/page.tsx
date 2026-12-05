"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import ErrorIcon from "@mui/icons-material/Error";
import Snackbar from "@/src/components/ui/Snackbar";
import { api } from "@/src/lib/api";

const CODE_LENGTH = 4;

const heading =
  "font-[family-name:var(--font-outfit)] font-semibold text-[#303030]";
const card =
  "flex w-full flex-col gap-3 rounded-xl bg-white p-5 shadow-[0_1px_2px_0_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.07)] sm:max-w-120 sm:p-6";
const fieldLabel = "text-xs leading-[1.3] text-neutral-500";
const control =
  "h-11 w-full rounded-lg border border-divider bg-white px-3 text-sm text-text outline-none placeholder:text-neutral-700 focus:border-[#0f6b5f] focus:ring-2 focus:ring-[#0f6b5f]/15 sm:h-9";
const primaryButton =
  "flex h-11 w-full items-center justify-center rounded-lg border border-[#0f6b5f] bg-[#0f6b5f] px-3 text-sm font-medium leading-[1.2] text-cream hover:bg-[#0c5a50] disabled:opacity-60 sm:h-9";
const ghostButton =
  "flex h-11 w-full items-center justify-center rounded-lg px-1 text-sm font-medium leading-[1.2] text-[#0f6b5f] hover:bg-accent-900 disabled:opacity-60 sm:h-9";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "reset">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");

  const sendCode = useMutation({
    mutationFn: () =>
      api(
        `/api/auth/forgot-password?email=${encodeURIComponent(email.trim())}`,
        {
          method: "POST",
        },
      ),
    onSuccess: () => setStep("reset"),
  });

  const reset = useMutation({
    mutationFn: () =>
      api<"CUSTOMER" | "STORE">("/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), code, password }),
      }),
    // Send the user to the login page that matches their account
    onSuccess: (role) =>
      router.push(role === "STORE" ? "/store/login" : "/login"),
  });

  const emailValid = /^\S+@\S+\.\S+$/.test(email.trim());
  const canReset =
    code.length === CODE_LENGTH && password.length >= 6 && !reset.isPending;

  const error =
    step === "email" ? sendCode.error : (reset.error ?? sendCode.error);

  return (
    <main className="min-h-[calc(100dvh-68px)] bg-[#f1f1f1] pb-12 font-(family-name:--font-inter) lg:pb-16">
      <div className="mx-auto flex w-full max-w-360 justify-center px-4 py-10 sm:px-6 lg:py-16">
        <section className={card}>
          <p className="text-kicker font-medium uppercase leading-[1.3] tracking-[0.6px] text-[#0f6b5f]">
            {step === "email" ? "Step 1 of 2" : "Step 2 of 2"}
          </p>
          <h2 className={`${heading} text-h3 leading-[1.2] tracking-[-0.22px]`}>
            {step === "email" ? "Reset your password" : "Choose a new password"}
          </h2>
          <p className="text-[13px] leading-normal text-neutral-400">
            {step === "email" ? (
              "Enter the email on your account. We'll send you a code."
            ) : (
              <>
                If an account uses{" "}
                <span dir="ltr" className="whitespace-nowrap text-neutral-500">
                  {email.trim()}
                </span>
                , a code was sent to it.
              </>
            )}
          </p>

          {step === "email" ? (
            <>
              <div className="flex flex-col gap-1.25">
                <label htmlFor="email" className={fieldLabel}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    sendCode.reset();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && emailValid) sendCode.mutate();
                  }}
                  dir="ltr"
                  className={control}
                />
              </div>

              <button
                type="button"
                onClick={() => sendCode.mutate()}
                disabled={!emailValid || sendCode.isPending}
                className={primaryButton}
              >
                {sendCode.isPending ? "Sending..." : "Send code"}
              </button>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-1.25">
                <label htmlFor="otp" className={fieldLabel}>
                  {CODE_LENGTH}-digit code
                </label>
                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={CODE_LENGTH}
                  autoFocus
                  placeholder={"•".repeat(CODE_LENGTH)}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.replace(/\D/g, ""));
                    reset.reset();
                  }}
                  dir="ltr"
                  className={`${control} text-center tracking-[10px]`}
                />
              </div>

              <div className="flex flex-col gap-1.25">
                <label htmlFor="password" className={fieldLabel}>
                  New password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    reset.reset();
                  }}
                  className={control}
                />
              </div>

              <button
                type="button"
                onClick={() => reset.mutate()}
                disabled={!canReset}
                className={primaryButton}
              >
                {reset.isPending ? "Saving..." : "Reset password"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setCode("");
                  reset.reset();
                  sendCode.mutate();
                }}
                disabled={sendCode.isPending}
                className={ghostButton}
              >
                {sendCode.isPending ? "Sending..." : "Resend code"}
              </button>
            </>
          )}

          {error && (
            <p
              role="alert"
              className="flex items-center gap-1.5 text-xs leading-normal text-critical-text"
            >
              <ErrorIcon sx={{ fontSize: 16 }} />
              {error.message}
            </p>
          )}

          <p className="text-center text-xs text-neutral-500">
            Remembered it?{" "}
            <Link href="/login" className="font-medium text-accent">
              Customer log in
            </Link>{" "}
            ·{" "}
            <Link href="/store/login" className="font-medium text-accent">
              Store log in
            </Link>
          </p>

          {step === "reset" && sendCode.isSuccess && (
            <Snackbar
              type="success"
              message="Check your email for the code."
              onClose={sendCode.reset}
            />
          )}
        </section>
      </div>
    </main>
  );
}
