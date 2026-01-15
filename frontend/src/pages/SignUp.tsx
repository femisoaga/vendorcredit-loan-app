import React, { useMemo, useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../services/firebase";
import { Link, useNavigate } from "react-router-dom";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function SignUp() {
  const nav = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validation = useMemo(() => {
    const errs: string[] = [];
    if (!fullName.trim()) errs.push("Full name is required.");
    if (!email.trim()) errs.push("Email is required.");
    else if (!isValidEmail(email)) errs.push("Email format is invalid.");
    if (!password) errs.push("Password is required.");
    else if (password.length < 6) errs.push("Password must be at least 6 characters.");
    return errs;
  }, [fullName, email, password]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (validation.length) {
      setError(validation[0]);
      return;
    }

    setSubmitting(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: fullName.trim() });
      nav("/app");
    } catch (err: any) {
      // Firebase gives codes like auth/email-already-in-use
      const msg =
        err?.code === "auth/email-already-in-use"
          ? "That email is already in use."
          : err?.code === "auth/invalid-email"
          ? "That email address is invalid."
          : err?.code === "auth/weak-password"
          ? "Password is too weak."
          : "Sign up failed. Please try again.";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold">Sign Up</h1>
        <p className="text-sm text-gray-600 mt-1">Create an account to apply for a loan.</p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Full Name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-black/10"
              placeholder="Jane Doe"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-black/10"
              placeholder="jane@email.com"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-md border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-black/10"
              placeholder="Min 6 characters"
            />
          </div>

          {error ? (
            <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-md bg-black text-white py-3 font-medium disabled:opacity-60"
          >
            {submitting ? "Creating account..." : "Create Account"}
          </button>

          <div className="text-sm text-gray-700">
            Already have an account?{" "}
            <Link className="underline" to="/signin">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
    
}
