import { Icon, icons } from "../icons/index";
import { todaySchedule } from "../data/index";

export default function ScheduleStrip() {
  return (
    <div className="mx-6 mb-8">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-bold flex items-center gap-2">
            <Icon path={icons.clock} size={16} />
            Today's Schedule
          </h3>
          <span className="text-xs text-slate-500">
            {todaySchedule.length} classes
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1">
          {todaySchedule.map((cls) => (
            <div
              key={cls.time + cls.subj}
              className={`shrink-0 rounded-xl px-4 py-3 border text-center min-w-[110px] ${
                cls.current
                  ? "bg-violet-600/20 border-violet-500 text-violet-300"
                  : cls.done
                    ? "bg-slate-800/40 border-slate-700 text-slate-500"
                    : "bg-slate-800/70 border-slate-700 text-slate-300"
              }`}
            >
              <p className="text-xs font-bold mb-1">{cls.time}</p>
              <p className="text-sm font-semibold">{cls.subj}</p>
              <p className="text-xs opacity-60 mt-0.5">{cls.room}</p>
              {cls.current && (
                <span className="mt-1 inline-block text-[10px] bg-violet-500 text-white rounded-full px-2">
                  Now
                </span>
              )}
              {cls.done && (
                <span className="mt-1 inline-block text-[10px] text-emerald-500">
                  ✓ Done
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
