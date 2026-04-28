import { useNavigate } from "react-router-dom";
import { Icon, icons } from "../icons/index";
import { pendingMarks } from "../data/index";

const statusStyles = {
  urgent: "bg-red-500/15 text-red-400 border border-red-500/30",
  pending: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
  upcoming: "bg-slate-700 text-slate-400 border border-slate-600",
};

export default function MarksCard() {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <div className="relative h-36">
        <img
          src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80"
          alt="marks"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        <div className="absolute bottom-4 left-5 flex items-end gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Icon path={icons.marks} size={18} />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg leading-none">
              Submit Marks
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">Pending assessments</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {pendingMarks.map((item) => (
          <div
            key={item.subject}
            className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">
                {item.subject}
              </p>
              <p className="text-slate-500 text-xs">
                Class {item.class} · Due {item.due}
              </p>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${statusStyles[item.status]}`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>

      <div className="px-4 pb-4">
        <button
          onClick={() => navigate("/marks")}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-violet-600/10 border border-violet-600/30 text-violet-400 text-sm font-semibold hover:bg-violet-600/20 transition-colors"
        >
          Go to Submit Marks Page
          <Icon path={icons.arrow} size={15} />
        </button>
      </div>
    </div>
  );
}
