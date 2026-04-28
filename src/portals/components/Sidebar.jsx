import { useNavigate, useLocation } from "react-router-dom";
import { Icon, icons } from "../icons/index";
import { navItems, teacher } from "../data/index";
import LogoutButton from "./LogoutButton";

export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside
      className={`
        relative flex flex-col shrink-0 bg-slate-900 border-r border-slate-800
        transition-all duration-300 ease-in-out overflow-hidden
        ${isOpen ? "w-64" : "w-16"}
      `}
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500" />

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-800">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
          </svg>
        </div>
        {isOpen && (
          <span className="text-white font-bold text-lg tracking-tight whitespace-nowrap">
            Edu<span className="text-violet-400">Pro</span>
          </span>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-150 group relative
                ${
                  isActive
                    ? "bg-violet-600/20 text-violet-300"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }
              `}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-violet-400 rounded-r-full" />
              )}
              <span className="shrink-0">
                <Icon path={item.icon} size={18} />
              </span>
              {isOpen && (
                <span className="whitespace-nowrap">{item.label}</span>
              )}
              {/* Tooltip when sidebar is collapsed */}
              {!isOpen && (
                <span className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-lg">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Teacher Profile + Logout */}
      <div className="border-t border-slate-800 px-3 py-4">
        <div className="flex items-center gap-3">
          <img
            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${teacher.avatarSeed}`}
            alt="avatar"
            className="w-9 h-9 rounded-full bg-violet-700 shrink-0 object-cover border-2 border-violet-500"
          />
          {isOpen && (
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold truncate">
                {teacher.name}
              </p>
              <p className="text-slate-500 text-xs truncate">
                {teacher.subject}
              </p>
            </div>
          )}
        </div>
        {/* Logout — only show when sidebar is open */}
        {isOpen && (
          <button
            onClick={() => {
              localStorage.removeItem("token");
              console.log("removed:", localStorage.getItem("token")); // should be null
              navigate("/signin");
            }}
            className="mt-3 w-full flex items-center gap-2 text-slate-500 hover:text-red-400 text-xs px-1"
          >
            Sign out
          </button>
        )}
      </div>
    </aside>
  );
}
