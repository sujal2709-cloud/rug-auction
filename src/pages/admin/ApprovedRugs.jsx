import React, { useState } from "react";
import { useAdmin } from "../../context/useAdmin";
import AdminLayout from "../../components/admin/AdminLayout";
import ConfirmDialog from "../../components/ConfirmDialog";

const ApprovedRugs = () => {
  const { approvedRugs, updateApprovedRug, deleteApprovedRug } = useAdmin();
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState(null);
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    rugId: null,
    rugName: null,
  });

  const handleEditClick = (rug) => {
    setEditingId(rug.id);
    setEditData({ ...rug });
  };

  const handleSaveEdit = () => {
    updateApprovedRug(editingId, editData);
    setEditingId(null);
    setEditData(null);
  };

  const handleDeleteClick = (rugId, rugName) => {
    setConfirmDialog({
      isOpen: true,
      rugId,
      rugName,
    });
  };

  const handleConfirmDelete = () => {
    deleteApprovedRug(confirmDialog.rugId);
    setConfirmDialog({ isOpen: false, rugId: null, rugName: null });
  };

  const handleEditChange = (field, value) => {
    setEditData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <AdminLayout>
      <div>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#5B2E1E] mb-2">
            Approved Rugs
          </h1>
          <p className="text-gray-600">
            Manage approved rugs in your collection
          </p>
        </div>

        {approvedRugs.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-16 text-center">
            <p className="text-4xl mb-4">📭</p>
            <p className="text-xl text-gray-800 font-semibold">
              No approved rugs yet
            </p>
            <p className="text-gray-600">Approve some rugs to see them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {approvedRugs.map((rug) => (
              <div key={rug.id}>
                {editingId === rug.id ? (
                  <EditRugCard
                    rug={editData}
                    onSave={handleSaveEdit}
                    onCancel={() => setEditingId(null)}
                    onChange={handleEditChange}
                  />
                ) : (
                  <RugCard
                    rug={rug}
                    onEdit={() => handleEditClick(rug)}
                    onDelete={() => handleDeleteClick(rug.id, rug.name)}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title="Delete Rug?"
        message={`Are you sure you want to delete "${confirmDialog.rugName}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() =>
          setConfirmDialog({ isOpen: false, rugId: null, rugName: null })
        }
        confirmText="Delete"
        isDangerous={true}
      />
    </AdminLayout>
  );
};

const RugCard = ({ rug, onEdit, onDelete }) => {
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
            label="Approved"
            value={rug.createdAt.toLocaleDateString()}
          />
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {rug.description}
        </p>

        {/* Status Badge */}
        <div className="mb-4">
          <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
            ✓ Approved
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onEdit}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
          >
            ✏️ Edit
          </button>
          <button
            onClick={onDelete}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 rounded-lg transition"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

const EditRugCard = ({ rug, onSave, onCancel, onChange }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Image */}
      <div className="h-48 bg-gray-200 overflow-hidden">
        <img
          src={rug.image}
          alt={rug.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Edit Form */}
      <div className="p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            value={rug.name}
            onChange={(e) => onChange("name", e.target.value)}
            className="w-full px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Price
          </label>
          <input
            type="text"
            value={rug.price}
            onChange={(e) => onChange("price", e.target.value)}
            className="w-full px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Size
          </label>
          <input
            type="text"
            value={rug.size}
            onChange={(e) => onChange("size", e.target.value)}
            className="w-full px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Material
          </label>
          <input
            type="text"
            value={rug.material}
            onChange={(e) => onChange("material", e.target.value)}
            className="w-full px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={rug.description}
            onChange={(e) => onChange("description", e.target.value)}
            rows="2"
            className="w-full px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            onClick={onSave}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition"
          >
            ✓ Save
          </button>
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-medium py-2 rounded-lg transition"
          >
            ✕ Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-gray-500 text-xs">{label}</p>
    <p className="font-semibold text-gray-800 text-sm">{value}</p>
  </div>
);

export default ApprovedRugs;
