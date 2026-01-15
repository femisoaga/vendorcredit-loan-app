import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";
import LoanForm from "../components/LoanForm";
import LoanHistory from "../components/LoanHistory";
import { Loan, getLoans } from "../services/api";

export default function AppPage() {
  const { user, logout } = useAuth();
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loadingLoans, setLoadingLoans] = useState<boolean>(true);

  async function refreshLoans() {
    if (!user) return;
    setLoadingLoans(true);
    try {
      const data = await getLoans(user);
      setLoans(data);
    } catch (err: any) {
      toast.error(err?.message ?? "Failed to load loans.");
    } finally {
      setLoadingLoans(false);
    }
  }

  useEffect(() => {
    refreshLoans();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-white rounded-sm shadow p-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Loan Portal</h1>
            <p className="text-sm text-gray-600 mt-1">Signed in as: {user.email}</p>
          </div>
          <button
            onClick={logout}
            className="rounded-sm border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
          >
            Log out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LoanForm user={user} onCreated={refreshLoans} />
          <LoanHistory loans={loans} loading={loadingLoans} />
        </div>
      </div>
    </div>
  );
}
