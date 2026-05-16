import React, { useState } from "react";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { apiUrl } from "../lib/api";
import { useAdmin } from "../context/useAdmin";

const INITIAL_FORM_DATA = {
  name: "",
  price: "",
  size: "",
  material: "",
  color: "",
  orientation: "horizontal",
  image: "",
  description: "",
  sellerName: "",
  origin: "",
};

const MATERIAL_OPTIONS = ["Wool", "Silk", "Cotton", "Synthetic", "Blend"];
const COLOR_OPTIONS = ["Red", "Blue", "Green", "Brown", "Black", "White", "Beige"];

const SellerSubmitRug = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const { submitRug, showToast } = useAdmin();

  const colorMap = {
    Red: "#ef4444",
    Blue: "#3b82f6",
    Green: "#22c55e",
    Brown: "#5B2E1E",
    Black: "#000",
    White: "#fff",
    Beige: "#f5f5dc",
  };

  const selectedColor = formData.color.split(",")[0].trim();
  const materialOptions = MATERIAL_OPTIONS.includes(formData.material)
    ? MATERIAL_OPTIONS
    : [formData.material, ...MATERIAL_OPTIONS].filter(Boolean);
  const colorOptions = COLOR_OPTIONS.includes(formData.color)
    ? COLOR_OPTIONS
    : [formData.color, ...COLOR_OPTIONS].filter(Boolean);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setFormData((prev) => ({ ...prev, image: imageUrl }));
    setError("");

    const formDataUpload = new FormData();
    formDataUpload.append("image", file);

    try {
      setLoading(true);

      const res = await fetch(apiUrl("/analyze"), {
        method: "POST",
        body: formDataUpload,
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "AI analysis failed");
      }

      const parsed =
        typeof data.result === "string" ? JSON.parse(data.result) : data.result;

      setFormData((prev) => ({
        ...prev,
        color: parsed.color || "",
        price: parsed.price || "",
        size: parsed.size || prev.size,
        material: parsed.material || "",
        origin: parsed.origin || prev.origin,
        description: parsed.description || "",
      }));
      showToast("success", "Rug details filled automatically");
    } catch (err) {
      setError(err.message);
      showToast("error", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitRug(formData);
    showToast("success", "Rug submitted for admin approval");
    setFormData(INITIAL_FORM_DATA);
  };

  return (
    <main className="min-h-screen bg-[#f8f6f3] px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-3 border-b border-[#D4B896] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#905A47]">
              Seller Submission
            </p>
            <h1 className="mt-2 text-4xl font-bold text-[#5B2E1E] md:text-5xl">
              Submit Rug
            </h1>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#905A47] bg-white px-4 py-2 text-sm font-semibold text-[#5B2E1E]">
            <AutoAwesomeIcon fontSize="small" />
            AI fills details after image upload
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-[28px] border border-[#E6D8C8] bg-white p-5 shadow-sm">
            <label
              htmlFor="rug-image"
              className="flex min-h-[520px] cursor-pointer flex-col items-center justify-center rounded-[22px] border-2 border-dashed border-[#D4B896] bg-[#F3F0EB] p-5 transition hover:border-[#905A47]"
            >
              {formData.image ? (
                <img
                  src={formData.image}
                  alt="Rug preview"
                  className="max-h-[500px] w-full object-contain"
                />
              ) : (
                <div className="max-w-sm text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#5B2E1E] shadow-sm">
                    <CloudUploadOutlinedIcon fontSize="large" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#5B2E1E]">
                    Upload rug image
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-gray-600">
                   
                  </p>
                </div>
              )}
            </label>

            <input
              id="rug-image"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="sr-only"
            />

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label
                htmlFor="rug-image"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#5B2E1E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#905A47]"
              >
                <CloudUploadOutlinedIcon fontSize="small" />
                Choose Image
              </label>
              <div className="flex items-center justify-center rounded-full border border-[#D4B896] bg-[#fffaf4] px-5 py-3 text-sm font-semibold text-[#5B2E1E]">
                {loading ? "Analyzing image..." : "Ready for AI details"}
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                {error}
              </p>
            )}
          </section>

          <section className="rounded-[28px] border border-[#E6D8C8] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#5B2E1E]">
                  Rug Details
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Fill seller and rug name manually. AI-estimated fields stay
                  editable before submission.
                </p>
              </div>
              <div className="hidden rounded-2xl bg-[#F3F0EB] p-3 text-[#905A47] sm:block">
                <Inventory2OutlinedIcon />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <Field
                name="sellerName"
                label="Seller Name"
                value={formData.sellerName}
                onChange={handleChange}
              />
              <Field
                name="name"
                label="Rug Name"
                value={formData.name}
                onChange={handleChange}
              />
              <Field
                name="price"
                label="Estimated Price"
                value={formData.price}
                onChange={handleChange}
              />
              <Field
                name="size"
                label="Size"
                value={formData.size}
                onChange={handleChange}
              />
              <Field
                name="origin"
                label="Origin / Style"
                value={formData.origin}
                onChange={handleChange}
              />

              <SelectField
                name="material"
                label="Material"
                value={formData.material}
                onChange={handleChange}
                options={materialOptions}
              />

              <SelectField
                name="color"
                label="Dominant Color"
                value={formData.color}
                onChange={handleChange}
                options={colorOptions}
              />

              <div className="flex items-center gap-3 rounded-2xl border border-[#D4B896] bg-[#fffaf4] px-4 py-3">
                <div
                  className="h-8 w-8 rounded-full border border-[#D4B896]"
                  style={{ background: colorMap[selectedColor] || "#f8f6f3" }}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-xs font-bold uppercase text-[#905A47]">
                    <PaletteOutlinedIcon sx={{ fontSize: 15 }} />
                    Color Preview
                  </div>
                  <p className="truncate text-sm font-semibold text-[#5B2E1E]">
                    {formData.color || "Waiting for image analysis"}
                  </p>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-bold text-[#5B2E1E]">
                  Description
                </label>
                <textarea
                  name="description"
                  placeholder="AI-generated description will appear here"
                  value={formData.description}
                  onChange={handleChange}
                  className="min-h-36 w-full resize-none rounded-2xl border border-[#905A47] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5B2E1E] focus:ring-2 focus:ring-[#D4B896]"
                />
              </div>

              <button
                type="submit"
                className="md:col-span-2 rounded-full bg-[#5B2E1E] px-6 py-3 text-base font-bold text-white transition hover:bg-[#905A47]"
              >
                Submit for Approval
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
};

const Field = ({ name, label, value, onChange }) => (
  <div>
    <label className="mb-2 block text-sm font-bold text-[#5B2E1E]">
      {label}
    </label>
    <input
      name={name}
      value={value}
      onChange={onChange}
      placeholder={label}
      className="h-12 w-full rounded-2xl border border-[#905A47] bg-white px-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#5B2E1E] focus:ring-2 focus:ring-[#D4B896]"
    />
  </div>
);

const SelectField = ({ name, label, value, onChange, options }) => (
  <div>
    <label className="mb-2 block text-sm font-bold text-[#5B2E1E]">
      {label}
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="h-12 w-full rounded-2xl border border-[#905A47] bg-white px-4 text-sm text-gray-800 outline-none transition focus:border-[#5B2E1E] focus:ring-2 focus:ring-[#D4B896]"
    >
      <option value="">{label}</option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  </div>
);

export default SellerSubmitRug;
