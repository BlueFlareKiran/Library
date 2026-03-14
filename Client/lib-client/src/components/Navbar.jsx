import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-[#1a1a2e] sticky top-0 z-50 h-15 flex items-center justify-between px-8">
      <div className="flex items-center gap-3">
        <span className="text-2xl">📚</span>
        <span className="text-white text-xl font-bold tracking-wide">LibraryOS</span>
      </div>
      <div className="flex gap-1">
        {[
          { to: "/library", label: "Library" },
          { to: "/students", label: "Students" },
          { to: "/books", label: "Books" },
        ].map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-white/15 text-white"
                  : "text-white/65 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}