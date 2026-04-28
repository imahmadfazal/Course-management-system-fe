import { useNavigate } from "react-router-dom";
import { Icon, icons } from "../icons/index";
import { teacher } from "../data/index";

export default function HeroSection() {
  const navigate = useNavigate();

  const miniStats = [
    { label: "Classes Done", value: "3/6", color: "text-emerald-400" },
    { label: "Students Online", value: "142", color: "text-sky-400" },
    { label: "Pending Tasks", value: "5", color: "text-amber-400" },
  ];

  return (
    <section className="relative mx-6 mt-6 rounded-2xl overflow-hidden min-h-[220px]">
      <img
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&q=80"
        alt="classroom"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent" />

      <div className="relative z-10 flex items-center justify-between p-8">
        <div>
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase mb-1">
            Welcome back
          </p>
          <h2 className="text-white text-3xl font-extrabold leading-tight mb-2">
            {teacher.name} 👋
          </h2>
          <p className="text-slate-300 text-sm max-w-sm">
            You have{" "}
            <span className="text-amber-400 font-bold">14 pending marks</span>{" "}
            to submit and{" "}
            <span className="text-emerald-400 font-bold">6 classes</span>{" "}
            scheduled today.
          </p>
          <div className="flex gap-3 mt-5">
            <button
              onClick={() => navigate("/attendance")}
              className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg shadow-violet-900/40"
            >
              <Icon path={icons.attendance} size={15} />
              Mark Attendance
            </button>
            <button
              onClick={() => navigate("/marks")}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              <Icon path={icons.marks} size={15} />
              Submit Marks
            </button>
          </div>
        </div>

        <div className="hidden lg:flex flex-col gap-3 mr-4">
          {miniStats.map((s) => (
            <div
              key={s.label}
              className="bg-slate-900/70 backdrop-blur border border-slate-700 rounded-xl px-4 py-2 text-center"
            >
              <p className={`text-xl font-extrabold ${s.color}`}>{s.value}</p>
              <p className="text-slate-400 text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
