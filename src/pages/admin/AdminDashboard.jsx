import React from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useAdmin } from "../../context/useAdmin";
import { useState } from "react";

const AdminPage = () => {
  const { getStats, pendingRugs, approveRug, rejectRug } = useAdmin();
  const stats = getStats();

  const StatCard = ({ label, value, icon, color }) => (
    <div className="bg-white rounded-xl shadow px-6 py-4 flex items-center gap-4">
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center text-white ${color}`}
      >
        {icon}
      </div>
      <div>
        <div className="text-sm text-[#6B4E2F]">{label}</div>
        <div className="text-2xl font-semibold text-[#3D2B14]">{value}</div>
      </div>
    </div>
  );

  const [selected, setSelected] = useState(null);
  const [auctionDate, setAuctionDate] = useState("");

  const openApprove = (rug) => {
    setSelected(rug);
    setAuctionDate("");
  };

  const handleApproveConfirm = () => {
    if (!selected) return;
    approveRug(selected.id, auctionDate || null);
    setSelected(null);
    setAuctionDate("");
  };

  const handleReject = (id) => {
    rejectRug(id);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Pending Rugs"
            value={stats.totalPending}
            icon="⏳"
            color="bg-[#A07850]"
          />
          <StatCard
            label="Approved Rugs"
            value={stats.totalApproved}
            icon="✅"
            color="bg-[#6B4E2F]"
          />
          <StatCard
            label="Messages"
            value={stats.unreadMessages}
            icon="💬"
            color="bg-[#7a3e2f]"
          />
          <StatCard
            label="Total Users"
            value={stats.totalUsers ?? 120}
            icon="👥"
            color="bg-[#8b5e3c]"
          />
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold mb-3 text-[#5B2E1E]">
              Recent Pending Rugs
            </h3>

            {pendingRugs.length === 0 ? (
              <p className="text-sm text-gray-500">
                No pending rugs right now.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pendingRugs.slice(0, 6).map((rug) => (
                  <div
                    key={rug.id}
                    className="flex gap-4 bg-[#FAF6F1] p-4 rounded-lg items-center"
                  >
                    <img
                      src={rug.image}
                      alt={rug.name}
                      className="w-28 h-20 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-[#3D2B14]">
                        {rug.name}
                      </div>
                      <div className="text-sm text-[#A07850]">
                        {rug.sellerName} • {rug.size}
                      </div>
                      <div className="text-sm text-[#3D2B14] mt-2">
                        {rug.price}
                      </div>
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => openApprove(rug)}
                          className="px-3 py-1 rounded bg-[#6B4E2F] text-white text-sm"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(rug.id)}
                          className="px-3 py-1 rounded bg-red-600 text-white text-sm"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
            <div className="flex flex-col gap-3">
              <button className="w-full bg-emerald-600 text-white py-2 rounded">
                Approve All Visible
              </button>
              <button className="w-full bg-red-600 text-white py-2 rounded">
                Reject Selected
              </button>
            </div>
          </div>
        </section>
        {/* Approve Modal */}
        {selected && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-11/12 max-w-md shadow-lg">
              <h3 className="text-lg font-semibold text-[#5B2E1E] mb-2">
                Approve "{selected.name}"
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Set auction start time (optional).
              </p>
              <input
                type="datetime-local"
                value={auctionDate}
                onChange={(e) => setAuctionDate(e.target.value)}
                className="w-full border rounded px-3 py-2 mb-4"
              />
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApproveConfirm}
                  className="px-4 py-2 rounded bg-[#6B4E2F] text-white"
                >
                  Confirm Approve
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminPage;
