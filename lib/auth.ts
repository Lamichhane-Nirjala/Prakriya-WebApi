const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api/v1";

type AuthResponse = {
  success: boolean;
  data: {
    email: string;
    fullname: string;
    username?: string;
    role: string;
  };
};

async function submitAuthRequest(
  action: "login" | "register",
  payload: Record<string, string>,
): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = (await response.json()) as
    | AuthResponse
    | { message?: string | string[] };

  if (!response.ok) {
    const message = "message" in result ? result.message : undefined;
    throw new Error(
      Array.isArray(message)
        ? message.join(", ")
        : message ?? `Unable to ${action}. Please try again.`,
    );
  }

  return result as AuthResponse;
}

export function registerUser(payload: {
  fullname: string;
  username: string;
  email: string;
  password: string;
}) {
  return submitAuthRequest("register", payload);
}

export function loginUser(payload: { email: string; password: string }) {
  return submitAuthRequest("login", payload);
}
