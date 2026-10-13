import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/registration-requests";

const roleBadgeStyles = {
  teacher: "bg-amber-100 text-amber-700 border-amber-200",
  mentor: "bg-teal-100 text-teal-700 border-teal-200",
  alumni: "bg-rose-100 text-rose-700 border-rose-200",
  student: "bg-sky-100 text-sky-700 border-sky-200",
};

/*
  Lists everyone who registered from the login page and is waiting.
  onApproved is called after an approval so the parent can refresh its user table.
*/
function PendingApprovals({ onApproved }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const authHeaders = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(API, authHeaders());
      setRequests(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load registration requests"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const approve = async (request) => {
    try {
      setBusyId(request._id);
      await axios.put(`${API}/${request._id}/approve`, {}, authHeaders());
      setRequests((prev) => prev.filter((r) => r._id !== request._id));
      if (onApproved) onApproved();
    } catch (err) {
      alert(err.response?.data?.message || "Could not approve this request");
      load();
    } finally {
      setBusyId(null);
    }
  };

  const reject = async (request) => {
    if (
      !window.confirm(
        `Reject the request from ${request.name}? They will not be able to log in.`
      )
    ) {
      return;
    }

    try {
      setBusyId(request._id);
      await axios.put(`${API}/${request._id}/reject`, {}, authHeaders());
      setRequests((prev) => prev.filter((r) => r._id !== request._id));
    } catch (err) {
      alert(err.response?.data?.message || "Could not reject this request");
      load();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden mb-8">
      <div className="flex items-center gap-3 p-5 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-900 flex-1">
          Pending registrations
          {requests.length > 0 && (
            <span className="ml-3 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
              {requests.length} waiting
            </span>
          )}
        </h2>

        <button
          onClick={load}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="p-6 text-slate-500 text-sm">Loading requests…</p>
      ) : error ? (
        <p className="p-6 text-red-600 text-sm">{error}</p>
      ) : requests.length === 0 ? (
        <p className="p-6 text-slate-500 text-sm">
          No one is waiting for approval right now.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wide">
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Requested</th>
                <th className="px-5 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((r) => (
                <tr key={r._id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-slate-900">
                    {r.name}
                  </td>
                  <td className="px-5 py-3 text-slate-600">{r.email}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold border capitalize ${
                        roleBadgeStyles[r.role] ||
                        "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {r.role}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-600">
                    {r.createdAt
                      ? new Date(r.createdAt).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => approve(r)}
                        disabled={busyId === r._id}
                        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => reject(r)}
                        disabled={busyId === r._id}
                        className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default PendingApprovals;
