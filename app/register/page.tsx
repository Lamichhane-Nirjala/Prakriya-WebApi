
"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { registerUser } from "../../lib/auth";
import { AuthField } from "../../components/auth/AuthField";

const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(1, "Full name is required")
      .min(3, "Name must be at least 3 characters"),
    username: z
      .string()
      .trim()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username must be 20 characters or fewer")
      .regex(/^[a-zA-Z0-9_]+$/, "Use only letters, numbers, and underscores"),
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
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const onSubmit = async (data: RegisterFormData) => {
    setSubmitError("");
    try {
      await registerUser({
        fullname: data.fullName,
        username: data.username.trim().toLowerCase(),
        email: data.email,
        password: data.password,
      });
      router.push("/dashboard");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to register. Please try again.",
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
            Create Your Account
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Join PRAKRIYA and simplify your service journey.
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          <AuthField
            id="fullName"
            label="Full name"
            type="text"
            placeholder="Enter your full name"
            autoComplete="name"
            registration={register("fullName")}
            error={errors.fullName}
          />

          <AuthField
            id="username"
            label="Username"
            type="text"
            placeholder="Choose a username"
            autoComplete="username"
            registration={register("username")}
            error={errors.username}
          />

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
            placeholder="Create a password"
            autoComplete="new-password"
            registration={register("password")}
            error={errors.password}
          />

          <AuthField
            id="confirmPassword"
            label="Confirm password"
            type="password"
            placeholder="Confirm your password"
            autoComplete="new-password"
            registration={register("confirmPassword")}
            error={errors.confirmPassword}
          />

          {submitError && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {submitError}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#234477] py-3 font-semibold text-white transition hover:bg-[#172f56] disabled:opacity-60"
          >
            {isSubmitting ? "Creating account..." : "Create account"}
          </button>

        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-sm text-slate-600">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-[#234477] hover:underline">
            Login
          </Link>
        </p>

        <p className="mt-6 text-center text-xs text-slate-400">
          By creating an account, you agree to our Terms and Privacy Policy.
        </p>

      </div>
    </main>
  );
}
