import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAdmin } from "../../context/useAdmin";

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const { getStats } = useAdmin();
  const stats = getStats();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const isActive = (path) => location.pathname === path;

  const navItems = [
    {
      path: "/admin/dashboard",
      label: "Dashboard",
      icon: "📊",
    },
    {
      path: "/admin/pending-rugs",
      label: "Pending Rugs",
      icon: "⏳",
      badge: stats.totalPending,
    },
    {
      path: "/admin/approved-rugs",
      label: "Approved Rugs",
      icon: "✅",
      badge: stats.totalApproved,
    },
    {
      path: "/admin/messages",
      label: "Messages",
      icon: "💬",
      badge: stats.unreadMessages,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-20 transform transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0 lg:w-20"
        } lg:relative lg:translate-x-0 lg:w-64 bg-[#5B2E1E] text-white shadow-lg`}
        aria-label="Sidebar"
      >
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            {sidebarOpen ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#A07850] to-[#6B4E2F] rounded-full flex items-center justify-center text-xl font-bold text-white">
                  R
                </div>
                <div>
                  <div className="text-lg font-semibold">RUG ADMIN</div>
                  <div className="text-xs text-slate-400">Manager</div>
                </div>
              </div>
            ) : (
              <div className="w-full flex items-center justify-center">
                <div className="w-10 h-10 bg-gradient-to-br from-[#A07850] to-[#6B4E2F] rounded-full flex items-center justify-center text-lg font-bold text-white">
                  R
                </div>
              </div>
            )}

            <div className="hidden lg:block">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded bg-[#7a3e2f] hover:bg-[#8e4d39]"
                aria-label="Toggle sidebar"
              >
                {sidebarOpen ? "«" : "»"}
              </button>
            </div>
          </div>

          <nav className="flex-1 overflow-auto px-2 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`group flex items-center gap-4 p-3 rounded-md transition-colors ${
                  isActive(item.path)
                    ? "bg-gradient-to-r from-[#7a3e2f] to-[#5B2E1E] text-white shadow"
                    : "text-white/90 hover:bg-[#7a3e2f] hover:text-white"
                }`}
              >
                <span className="text-2xl opacity-90">{item.icon}</span>
                {sidebarOpen && (
                  <>
                    <span className="flex-1 font-medium">{item.label}</span>
                    {item.badge > 0 && (
                      <span className="inline-flex items-center justify-center min-w-[28px] h-6 bg-red-500 text-white text-xs font-semibold rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800">
            {sidebarOpen ? (
              <div className="flex items-center justify-between">
                <div className="text-sm text-white/80">Admin Panel v1.0</div>
                <Link to="/" className="text-sm text-[#A07850] hover:underline">
                  Store
                </Link>
              </div>
            ) : (
              <div className="text-center">
                <Link to="/" className="text-[#A07850] hover:underline">
                  Store
                </Link>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-h-screen lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-white border-b border-[#EDE0D6]">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 bg-slate-100 rounded-md"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Open sidebar"
              >
                ☰
              </button>

              <div>
                <h2 className="text-lg font-semibold text-[#5B2E1E]">
                  Admin Dashboard
                </h2>
                <div className="text-sm text-[#6B4E2F]">
                  {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:block">
                <input
                  type="search"
                  placeholder="Search rugs, users..."
                  className="w-64 px-3 py-2 border rounded-md text-sm bg-[#FBF7F3] border-[#E6D8C4] focus:outline-none focus:ring-2 focus:ring-[#A07850]"
                />
              </div>

              <div className="flex items-center gap-3">
                <button className="p-2 rounded-md hover:bg-[#FAF6F1]">
                  🔔
                </button>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#A07850] to-[#6B4E2F] rounded-full flex items-center justify-center text-sm font-bold text-white">
                    A
                  </div>
                  <div className="hidden sm:block text-sm">
                    <div className="font-medium text-[#3D2B14]">Admin</div>
                    <div className="text-xs text-[#6B4E2F]">admin@rug.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-6">
          <div className="max-w-full mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
