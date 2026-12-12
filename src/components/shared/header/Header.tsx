import { HomeIcon, Layers, User } from "lucide-react";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const ACTIVE_LINK_CLASS =
  "bg-gradient-to-br from-teal-500 to-emerald-400 text-neutral-950 shadow-[0_0_16px_rgba(45,212,191,0.35)]";
const INACTIVE_LINK_CLASS =
  "text-neutral-600 hover:bg-black/[0.06] hover:text-black dark:text-neutral-400 dark:hover:bg-white/[0.1] dark:hover:text-white";

export default function Header() {
  const location = useLocation();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const isHomeActive = location.pathname === "/";
  const isWorksActive =
    location.pathname === "/selected-work" || location.pathname === "/work";
  const isAboutActive = location.pathname === "/about";

  const navItems = [
    { to: "/", label: "Home", icon: HomeIcon, active: isHomeActive },
    { to: "/selected-work", label: "Works", icon: Layers, active: isWorksActive },
    { to: "/about", label: "About", icon: User, active: isAboutActive }
  ];

  return (
    <aside
      aria-label="Primary Navigation Dock"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-300">
      <nav className="flex flex-row items-center gap-1.5 rounded-full border p-1.5 backdrop-blur-xl shadow-2xl border-black/10 bg-white/90 text-neutral-800 shadow-black/10 dark:border-white/15 dark:bg-[#141416]/90 dark:text-neutral-200 dark:shadow-black/70">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-label={item.label}
              title={item.label}
              className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 ${
                item.active ? ACTIVE_LINK_CLASS : INACTIVE_LINK_CLASS
              }`}>
              <Icon
                aria-hidden="true"
                className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.9}
              />
              {/* Top Tooltip */}
              <span className="pointer-events-none hidden md:block absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-black/10 dark:border-white/15 bg-white dark:bg-[#18181b] px-2.5 py-1 font-sans text-xs font-medium text-neutral-900 dark:text-neutral-100 opacity-0 shadow-lg transition-all duration-150 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
