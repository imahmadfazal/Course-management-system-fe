import { useNavigate } from "react-router-dom";
import { Icon, icons } from "../icons/index";
import { teacher } from "../data/index";

export default function Topbar({ sidebarOpen, onToggleSidebar }) {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800 shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
        >
          <Icon path={sidebarOpen ? icons.close : icons.menu} size={18} />
        </button>
        <div>
          <h1 className="text-white font-bold text-lg leading-tight">
            Teacher Dashboard
          </h1>
          <p className="text-slate-500 text-xs">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors">
          <Icon path={icons.bell} size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-500 rounded-full" />
        </button>
        <img
          src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${teacher.avatarSeed}`}
          alt="avatar"
          onClick={() => navigate("/profile")}
          className="w-9 h-9 rounded-full bg-violet-700 object-cover border-2 border-violet-500 cursor-pointer"
        />
      </div>
    </header>
  );
}
