import { useState } from "react";
import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import {
  TbLayoutDashboard,
  TbBriefcase,
  TbMessageCircle,
  TbMail,
  TbPhoto,
  TbSettings,
  TbLogout,
  TbMenu2,
  TbX,
  TbExternalLink,
} from "react-icons/tb";
import { useAuth } from "../../context/useAuth";

const navItems = [
  { label: "Overview", to: "/admin", icon: TbLayoutDashboard, end: true },
  { label: "Portfolios", to: "/admin/portfolios", icon: TbBriefcase, end: false },
  { label: "Testimonials", to: "/admin/testimonials", icon: TbMessageCircle, end: false },
  { label: "Inquiries", to: "/admin/inquiries", icon: TbMail, end: false },
  { label: "Gallery", to: "/admin/gallery", icon: TbPhoto, end: false },
  { label: "Site Settings", to: "/admin/settings", icon: TbSettings, end: false },
];

interface AdminSidebarProps {
  userEmail: string;
  onLogout: () => void;
  onClose: () => void;
}

function AdminSidebar({ userEmail, onLogout, onClose }: AdminSidebarProps) {
  return (
    <div className="flex flex-col h-full bg-zinc-950 text-zinc-100 w-64 border-r border-zinc-800">
      <div className="px-6 py-6 border-b border-zinc-800 flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-[0.28em] font-bold text-orion-orange block">
            HAANAV EVIORS
          </span>
          <h1 className="text-lg font-extrabold tracking-tight text-white mt-0.5">
            Admin Console
          </h1>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden text-zinc-400 hover:text-white p-1"
          aria-label="Close sidebar"
        >
          <TbX className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-orion-orange text-zinc-950 shadow-md"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800 space-y-3">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-zinc-300 transition-colors"
        >
          <span>View Live Website</span>
          <TbExternalLink className="w-4 h-4 text-orion-orange" />
        </Link>

        <div className="px-2 py-1 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
              Signed in as
            </p>
            <p className="text-xs text-zinc-200 font-medium truncate">
              {userEmail}
            </p>
          </div>
          <button
            onClick={onLogout}
            title="Sign out"
            className="p-2 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-zinc-900 transition-colors cursor-pointer"
          >
            <TbLogout className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  const userEmail = user?.email || "Admin";

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0 sticky top-0 h-screen">
        <AdminSidebar
          userEmail={userEmail}
          onLogout={handleLogout}
          onClose={() => setSidebarOpen(false)}
        />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-10">
            <AdminSidebar
              userEmail={userEmail}
              onLogout={handleLogout}
              onClose={() => setSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-white border-b border-zinc-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg text-zinc-700 hover:bg-zinc-100"
            aria-label="Open menu"
          >
            <TbMenu2 className="w-6 h-6" />
          </button>
          <span className="text-xs font-extrabold uppercase tracking-widest text-zinc-900">
            Haanav Admin
          </span>
          <button
            onClick={handleLogout}
            className="p-2 rounded-lg text-zinc-500 hover:text-red-600"
            aria-label="Logout"
          >
            <TbLogout className="w-5 h-5" />
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
