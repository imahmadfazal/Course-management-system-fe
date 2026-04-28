import { Icon, icons } from "../icons/index";

// LogoutButton is a "dumb" UI component — it knows nothing about auth.
// The parent passes in the onClick handler with whatever logic it needs.
export default function LogoutButton({ onClick }) {
  return (
    <button
      onClick={() => onClick()}
      className="mt-3 w-full flex items-center gap-2 text-slate-500 hover:text-red-400 text-xs transition-colors px-1 group"
    >
      <Icon path={icons.logout} size={14} />
      <span className="group-hover:translate-x-0.5 transition-transform duration-150">
        Sign out
      </span>
    </button>
  );
}
