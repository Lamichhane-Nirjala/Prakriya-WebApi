import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

type AuthFieldProps = {
  autoComplete: string;
  error?: FieldError;
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  type: "email" | "password" | "text";
};

export function AuthField({
  autoComplete,
  error,
  id,
  label,
  placeholder,
  registration,
  type,
}: AuthFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>
      <input
        {...registration}
        id={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-red-100"
            : "border-slate-300 focus:border-[#234477] focus:ring-blue-100"
        }`}
      />
      {error?.message && (
        <p id={errorId} role="alert" className="mt-1 text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
}
