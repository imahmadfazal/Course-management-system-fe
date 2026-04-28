import { Icon } from "../icons/index";
import { statsCards } from "../data/index";

export default function StatsRow() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mx-6 mt-6">
      {statsCards.map((card) => (
        <div
          key={card.label}
          className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center gap-4"
        >
          <div
            className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shrink-0 shadow-lg text-white`}
          >
            <Icon path={card.icon} size={18} />
          </div>
          <div>
            <p className="text-white text-xl font-extrabold leading-none">
              {card.value}
            </p>
            <p className="text-slate-500 text-xs mt-0.5">{card.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
