import { FiInbox } from "react-icons/fi";
import { Loan } from "../services/api";

function formatDate(iso: string) {
  const d = new Date(iso);
  return isNaN(d.getTime()) ? iso : d.toLocaleString();
}

export default function LoanHistory({
  loans,
  loading,
}: {
  loans: Loan[];
  loading: boolean;
}) {
  return (
    <div className="bg-white rounded-sm shadow p-6">
      <h2 className="text-lg font-semibold">Loan History</h2>
      <p className="text-sm text-gray-600 mt-1">All loans tied to your account.</p>

      <div className="mt-4">
        {loading ? (
          <div className="text-sm text-gray-600">Loading loans...</div>
        ) : loans.length === 0 ? (
          <div className="flex items-center gap-3 rounded-sm border border-dashed border-gray-200 p-4 text-sm text-gray-600">
            <FiInbox className="h-5 w-5 text-gray-400" aria-hidden="true" />
            <span>No loans found yet.</span>
          </div>
        ) : (
          <div className="space-y-3">
            {loans.map((l) => (
              <div key={l.id} className="rounded-sm border border-gray-200 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-medium">₦{Number(l.amount).toLocaleString()}</div>
                    <div className="text-sm text-gray-600">{l.purpose}</div>
                    <div className="text-sm text-gray-600">
                      Term: {l.termValue} {l.termUnit}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">{formatDate(l.createdAtUtc)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
