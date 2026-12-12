import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/file/d/16aIW0JW7OLZT10-j0VBp9X_Y5WInYsvL/view?usp=sharing";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  function toggleTheme() {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }

  function handleServicesClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  const navLinkClass = (active: boolean) =>
    `text-sm transition-colors duration-200 ${
      active
        ? "text-[#0d0d0d] dark:text-[#f0eeea] font-medium"
        : "text-[#686868] hover:text-[#0d0d0d] dark:text-[#a6a5a2] dark:hover:text-[#f0eeea]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[0.06] dark:border-white/[0.06] bg-[#f7f5f2]/90 dark:bg-[#0b0b0b]/90 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-5 sm:px-10 lg:px-14">
        {/* Left: Personal Name / Logo */}
        <Link
          to="/"
          className="font-serif text-2xl tracking-tight text-[#0d0d0d] dark:text-[#f0eeea] hover:opacity-80 transition-opacity">
          Supriya
        </Link>

        {/* Right: Minimal Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/selected-work" className={navLinkClass(location.pathname === "/selected-work")}>
            Works
          </Link>
          <a
            href="#services"
            onClick={handleServicesClick}
            className="text-sm text-[#686868] hover:text-[#0d0d0d] dark:text-[#a6a5a2] dark:hover:text-[#f0eeea] transition-colors duration-200">
            Services
          </a>
          <Link to="/about" className={navLinkClass(location.pathname === "/about")}>
            About
          </Link>
          <a
            href="https://www.behance.net/supriyamaurya5"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#686868] hover:text-[#0d0d0d] dark:text-[#a6a5a2] dark:hover:text-[#f0eeea] transition-colors duration-200">
            Behance
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#686868] hover:text-[#0d0d0d] dark:text-[#a6a5a2] dark:hover:text-[#f0eeea] transition-colors duration-200">
            Resume
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 dark:border-white/10 text-[#525252] dark:text-[#a6a5a2] hover:text-[#0d0d0d] dark:hover:text-[#f0eeea] transition-colors">
            {darkMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 dark:border-white/10 text-[#525252] dark:text-[#a6a5a2]">
            {darkMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 dark:border-white/10 text-[#0d0d0d] dark:text-[#f0eeea]">
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-black/[0.06] dark:border-white/[0.06] bg-[#f7f5f2] dark:bg-[#0b0b0b] px-6 py-6 md:hidden">
          <div className="flex flex-col space-y-4 font-sans text-base">
            <Link to="/selected-work" className={navLinkClass(location.pathname === "/selected-work")}>
              Works
            </Link>
            <a
              href="#services"
              onClick={handleServicesClick}
              className="text-sm text-[#686868] dark:text-[#a6a5a2]">
              Services
            </a>
            <Link to="/about" className={navLinkClass(location.pathname === "/about")}>
              About
            </Link>
            <Link to="/work" className={navLinkClass(location.pathname === "/work")}>
              Work Archive
            </Link>
            <a
              href="https://www.behance.net/supriyamaurya5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#686868] dark:text-[#a6a5a2]">
              Behance
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#686868] dark:text-[#a6a5a2]">
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

