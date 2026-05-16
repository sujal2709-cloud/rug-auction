import React, { useState } from "react";
import { useAdmin } from "../../context/useAdmin";
import AdminLayout from "../../components/admin/AdminLayout";
import ConfirmDialog from "../../components/ConfirmDialog";

const PendingRugs = () => {
  const { pendingRugs, approveRug, rejectRug } = useAdmin();
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    action: null,
    rugId: null,
    rugName: null,
  });

  const handleApproveClick = (rugId, rugName) => {
    setConfirmDialog({
      isOpen: true,
      action: "approve",
      rugId,
      rugName,
    });
  };

  const handleRejectClick = (rugId, rugName) => {
    setConfirmDialog({
      isOpen: true,
      action: "reject",
      rugId,
      rugName,
    });
  };

  const handleConfirm = () => {
    if (confirmDialog.action === "approve") {
      approveRug(confirmDialog.rugId);
    } else if (confirmDialog.action === "reject") {
      rejectRug(confirmDialog.rugId);
    }
    setConfirmDialog({
      isOpen: false,
      action: null,
      rugId: null,
      rugName: null,
    });
  };

  const handleCancel = () => {
    setConfirmDialog({
      isOpen: false,
      action: null,
      rugId: null,
      rugName: null,
    });
  };

  return (
    <AdminLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#5B2E1E] mb-2">
            Pending Rugs
          </h1>
          <p className="text-gray-600">
            Review and approve rugs submitted by sellers
          </p>
        </div>

        {pendingRugs.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-16 text-center">
            <p className="text-4xl mb-4">🎉</p>
            <p className="text-xl text-gray-800 font-semibold">
              All caught up!
            </p>
            <p className="text-gray-600">
              No pending rugs to review right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingRugs.map((rug) => (
              <RugCard
                key={rug.id}
                rug={rug}
                onApprove={() => handleApproveClick(rug.id, rug.name)}
                onReject={() => handleRejectClick(rug.id, rug.name)}
              />
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={
          confirmDialog.action === "approve" ? "Approve Rug?" : "Reject Rug?"
        }
        message={
          confirmDialog.action === "approve"
            ? `Are you sure you want to approve "${confirmDialog.rugName}"? It will be added to the approved collection.`
            : `Are you sure you want to reject "${confirmDialog.rugName}"? This action cannot be undone.`
        }
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText={confirmDialog.action === "approve" ? "Approve" : "Reject"}
        isDangerous={confirmDialog.action === "reject"}
      />
    </AdminLayout>
  );
};

const RugCard = ({ rug, onApprove, onReject }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {/* Image */}
      <div className="h-48 bg-gray-200 overflow-hidden">
        <img
          src={rug.image}
          alt={rug.name}
          className="w-full h-full object-cover hover:scale-110 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-1">{rug.name}</h3>
        <p className="text-sm text-gray-500 mb-3">
          Seller: <span className="font-semibold">{rug.sellerName}</span>
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
          <DetailItem label="Price" value={rug.price} />
          <DetailItem label="Size" value={rug.size} />
          <DetailItem label="Material" value={rug.material} />
          <DetailItem
            label="Submitted"
            value={rug.createdAt.toLocaleDateString()}
          />
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {rug.description}
        </p>

        {/* Status Badge */}
        <div className="mb-4">
          <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">
            ⏳ Pending Review
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onApprove}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition"
          >
            ✓ Approve
          </button>
          <button
            onClick={onReject}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 rounded-lg transition"
          >
            ✕ Reject
          </button>
        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-gray-500">{label}</p>
    <p className="font-semibold text-gray-800">{value}</p>
  </div>
);

export default PendingRugs;
