import React, { useMemo, useState } from "react";
import { User } from "firebase/auth";
import { toast } from "sonner";
import { CreateLoanRequest, createLoan } from "../services/api";

const PURPOSES = ["Business", "Education", "Medical", "Rent", "Personal"] as const;

export default function LoanForm({
  user,
  onCreated,
}: {
  user: User;
  onCreated: () => void;
}) {
  const [amount, setAmount] = useState<string>("");
  const [purpose, setPurpose] = useState<string>(PURPOSES[0]);
  const [termValue, setTermValue] = useState<string>("12");
  const [termUnit, setTermUnit] = useState<"months" | "years">("months");

  const [submitting, setSubmitting] = useState(false);
  const validation = useMemo(() => {
    const a = Number(amount);
    const t = Number(termValue);

    if (!amount.trim()) return "Loan amount is required.";
    if (!Number.isFinite(a) || a <= 0) return "Loan amount must be a number greater than 0.";
    if (!purpose.trim()) return "Loan purpose is required.";
    if (!termValue.trim()) return "Loan term is required.";
    if (!Number.isInteger(t) || t <= 0) return "Loan term must be a whole number greater than 0.";
    return null;
  }, [amount, purpose, termValue]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (validation) {
      toast.error(validation);
      return;
    }

    const payload: CreateLoanRequest = {
      amount: Number(amount),
      purpose: purpose.trim(),
      termValue: Number(termValue),
      termUnit,
    };

    setSubmitting(true);
    try {
      await createLoan(user, payload);
      toast.success("Loan application submitted successfully.");
      setAmount("");
      setTermValue("12");
      setTermUnit("months");
      setPurpose(PURPOSES[0]);
      onCreated();
    } catch (err: any) {
      toast.error(err?.message ?? "Failed to submit loan.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-sm shadow p-6">
      <h2 className="text-lg font-semibold">Loan Application</h2>
      <p className="text-sm text-gray-600 mt-1">Fill the form to apply for a loan.</p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4">
        <div>
          <label className="text-sm font-medium">Loan Amount</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            inputMode="decimal"
            placeholder="e.g. 50000"
            className="mt-1 w-full rounded-sm border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-black/10"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Loan Purpose</label>
          <select
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="mt-1 w-full rounded-sm border border-gray-300 p-3 bg-white focus:outline-none focus:ring-2 focus:ring-black/10"
          >
            {PURPOSES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium">Loan Term</label>
            <input
              value={termValue}
              onChange={(e) => setTermValue(e.target.value)}
              inputMode="numeric"
              placeholder="e.g. 12"
              className="mt-1 w-full rounded-sm border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-black/10"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Unit</label>
            <select
              value={termUnit}
              onChange={(e) => setTermUnit(e.target.value as "months" | "years")}
              className="mt-1 w-full rounded-sm border border-gray-300 p-3 bg-white focus:outline-none focus:ring-2 focus:ring-black/10"
            >
              <option value="months">Months</option>
              <option value="years">Years</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-sm bg-black text-white py-3 font-medium disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Apply for Loan"}
        </button>
      </form>
    </div>
  );
}
