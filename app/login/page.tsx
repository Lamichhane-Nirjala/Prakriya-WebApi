
"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { loginUser } from "../../lib/auth";
import { AuthField } from "../../components/auth/AuthField";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(20, "Password must be 20 characters or fewer"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const onSubmit = async (data: LoginFormData) => {
    setSubmitError("");
    try {
      await loginUser(data);
      router.push("/dashboard");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to log in. Please try again.",
      );
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-slate-50 to-white px-4 py-10">

      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">

        {/* Logo */}
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#234477] font-bold text-white">
            P
          </div>

          <span className="text-2xl font-extrabold tracking-wide text-[#234477]">
            PRAKRIYA
          </span>
        </Link>

        {/* Heading */}
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome back
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Log in to continue with PRAKRIYA.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Email */}
          <AuthField
            id="email"
            label="Email address"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            registration={register("email")}
            error={errors.email}
          />

          <AuthField
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            registration={register("password")}
            error={errors.password}
          />

          <div className="-mt-2 text-right">
            <Link href="/forget-password" className="text-sm font-semibold text-[#234477] hover:underline">
              Forgot password?
            </Link>
          </div>

          {submitError && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {submitError}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#234477] py-3 font-semibold text-white transition hover:bg-[#172f56] disabled:opacity-60"
          >
            {isSubmitting ? "Logging in..." : "Log in"}
          </button>

        </form>

        {/* Register Link */}
        <p className="mt-6 text-center text-sm text-slate-600">
          New to PRAKRIYA?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#234477] hover:underline"
          >
            Create an account
          </Link>
        </p>

        {/* Back to Home */}
        <div className="mt-6 border-t border-slate-100 pt-5 text-center">
          <Link
            href="/"
            className="text-sm text-slate-500 hover:text-[#234477]"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}
