import { User } from "firebase/auth";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

type HttpMethod = "GET" | "POST";

async function request<T>(
  user: User,
  path: string,
  method: HttpMethod,
  body?: unknown
): Promise<T> {
  const token = await user.getIdToken();

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let message = "Request failed.";
    try {
      const data = await res.json();
      if (data?.message) message = data.message;
    } catch {}
    throw new Error(message);
  }

  return (await res.json()) as T;
}

export type Loan = {
  id: string;
  amount: number;
  purpose: string;
  termValue: number;
  termUnit: "months" | "years";
  createdAtUtc: string;
};

export type CreateLoanRequest = {
  amount: number;
  purpose: string;
  termValue: number;
  termUnit: "months" | "years";
};

export async function createLoan(user: User, payload: CreateLoanRequest) {
  return request<{ id: string }>(user, "/api/loans", "POST", payload);
}

export async function getLoans(user: User) {
  return request<Loan[]>(user, "/api/loans", "GET");
}
