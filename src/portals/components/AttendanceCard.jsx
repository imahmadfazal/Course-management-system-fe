import { useNavigate } from "react-router-dom";
import { Icon, icons } from "../icons/index";
import { recentAttendance } from "../data/index";

function ProgressBar({ pct }) {
  const color =
    pct >= 90 ? "bg-emerald-500" : pct >= 80 ? "bg-amber-400" : "bg-red-500";
  const textColor =
    pct >= 90
      ? "text-emerald-400"
      : pct >= 80
        ? "text-amber-400"
        : "text-red-400";

  return (
    <div className="flex items-center gap-2 shrink-0">
      <div className="w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={`text-xs font-bold w-8 text-right ${textColor}`}>
        {pct}%
      </span>
    </div>
  );
}

export default function AttendanceCard() {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <div className="relative h-36">
        <img
          src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80"
          alt="attendance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        <div className="absolute bottom-4 left-5 flex items-end gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Icon path={icons.attendance} size={18} />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg leading-none">
              Attendance
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">
              Recent class records
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {recentAttendance.map((row) => (
          <div
            key={row.class}
            className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">
                {row.class}
              </p>
              <p className="text-slate-500 text-xs">
                {row.date} · {row.present}/{row.total} present
              </p>
            </div>
            <ProgressBar pct={row.pct} />
          </div>
        ))}
      </div>

      <div className="px-4 pb-4">
        <button
          onClick={() => navigate("/selectSection")}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600/10 border border-emerald-600/30 text-emerald-400 text-sm font-semibold hover:bg-emerald-600/20 transition-colors"
        >
          Go to Attendance Page
          <Icon path={icons.arrow} size={15} />
        </button>
      </div>
    </div>
  );
}
// export default AttendancePage;
