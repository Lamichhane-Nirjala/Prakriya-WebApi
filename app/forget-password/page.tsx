"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AuthField } from "../../components/auth/AuthField";

const resetPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .email("Please enter a valid email address"),
});

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export default function ForgetPasswordPage() {
  const [isReady, setIsReady] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const onSubmit = async () => {
    setIsReady(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-slate-50 to-white px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#234477] font-bold text-white">P</span>
          <span className="text-2xl font-extrabold tracking-wide text-[#234477]">PRAKRIYA</span>
        </Link>

        <div className="mb-7 text-center">
          <span aria-hidden="true" className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#234477]">↺</span>
          <h1 className="text-2xl font-bold text-slate-800">Reset your password</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Enter the email address linked to your PRAKRIYA account.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => setIsReady(false)}
          className="space-y-5"
        >
          <AuthField
            id="email"
            label="Email address"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            registration={register("email")}
            error={errors.email}
          />

          {isReady && (
            <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800">
              Your email is valid. The password reset request is ready to connect to the backend; sending reset emails is not configured yet.
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#234477] py-3 font-semibold text-white transition hover:bg-[#172f56] disabled:opacity-60"
          >
            {isSubmitting ? "Checking..." : "Continue"}
          </button>
        </form>

        <div className="mt-6 space-y-3 text-center text-sm">
          <p className="text-slate-600">
            Remember your password?{" "}
            <Link href="/login" className="font-semibold text-[#234477] hover:underline">Log in</Link>
          </p>
          <Link href="/" className="inline-block text-slate-500 hover:text-[#234477]">← Back to Home</Link>
        </div>
      </section>
    </main>
  );
}
