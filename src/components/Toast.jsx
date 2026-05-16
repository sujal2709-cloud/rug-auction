import React from "react";
import { useAdmin } from "../context/useAdmin";

const Toast = () => {
  const { toast } = useAdmin();

  if (!toast) return null;

  const bgColor =
    toast.type === "success"
      ? "bg-green-500"
      : toast.type === "error"
        ? "bg-red-500"
        : "bg-blue-500";

  return (
    <div
      className={`fixed bottom-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg animate-pulse z-50`}
    >
      {toast.message}
    </div>
  );
};

export default Toast;
