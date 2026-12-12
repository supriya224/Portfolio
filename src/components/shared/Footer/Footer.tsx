import { FileText, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const RESUME_URL =
  "https://drive.google.com/file/d/16aIW0JW7OLZT10-j0VBp9X_Y5WInYsvL/view?usp=sharing";

export default function Footer() {
  return (
    <footer
      data-cursor="Let's Connect"
      className="relative overflow-hidden bg-[#f7f5f2] dark:bg-[#0b0b0b] text-[#0d0d0d] dark:text-[#f0eeea] transition-colors duration-300">
      {/* Subtle Bottom Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-72 max-w-3xl opacity-50 dark:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 65% 70% at 50% 100%, rgba(45, 212, 191, 0.14), rgba(16, 185, 129, 0.06) 50%, transparent 75%)"
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-6 pt-16 pb-0 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          {/* Left: Editorial CTA + Social Icons */}
          <div className="md:col-span-6 space-y-5">
            <h2 className="font-serif italic text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.02] text-[#0d0d0d] dark:text-[#f0eeea]">
              Let&apos;s build
              <br />
              something great
            </h2>

            <p className="max-w-sm text-sm text-[#525252] dark:text-[#a6a5a2] leading-relaxed">
              Feel free to reach out anytime, I&apos;m always up for new projects and a good chat about design.
            </p>

            {/* Social Links: LinkedIn, Instagram, Dribbble, Behance, GitHub, Email, Resume */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-[#686868] dark:text-[#8c8c8a]">
              <a
                href="https://www.linkedin.com/in/supriya-maurya-34a85b1a7/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="hover:text-[#0d0d0d] dark:hover:text-white transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/supri_241d/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="hover:text-[#0d0d0d] dark:hover:text-white transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://dribbble.com/Supriya_224"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dribbble"
                title="Dribbble"
                className="hover:text-[#0d0d0d] dark:hover:text-white transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
                  <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
                  <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
                </svg>
              </a>
              <a
                href="https://www.behance.net/supriyamaurya5"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance"
                title="Behance"
                className="hover:text-[#0d0d0d] dark:hover:text-white transition-colors font-sans text-sm font-bold leading-none">
                Bē
              </a>
              <a
                href="https://github.com/supriya224"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="hover:text-[#0d0d0d] dark:hover:text-white transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="mailto:supriyam224@gmail.com"
                aria-label="Email Supriya"
                title="Email"
                className="hover:text-[#0d0d0d] dark:hover:text-white transition-colors">
                <Mail size={18} strokeWidth={1.7} />
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Resume"
                title="Resume"
                className="hover:text-[#0d0d0d] dark:hover:text-white transition-colors">
                <FileText size={18} strokeWidth={1.7} />
              </a>
            </div>
          </div>

          {/* Right: Explore & Info Columns */}
          <div className="md:col-span-6 grid grid-cols-2 gap-8 md:justify-items-end">
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#787876] block">
                Explore
              </span>
              <ul className="space-y-2.5 text-sm text-[#525252] dark:text-[#deddd9]">
                <li>
                  <Link to="/selected-work" className="hover:opacity-60 transition-opacity">
                    Works
                  </Link>
                </li>
                <li>
                  <a href="/#services" className="hover:opacity-60 transition-opacity">
                    Services
                  </a>
                </li>
                <li>
                  <Link to="/about" className="hover:opacity-60 transition-opacity">
                    About
                  </Link>
                </li>
                <li>
                  <a href="mailto:supriyam224@gmail.com" className="hover:opacity-60 transition-opacity">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#787876] block">
                Info
              </span>
              <ul className="space-y-2.5 text-sm text-[#525252] dark:text-[#deddd9]">
                <li>
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-60 transition-opacity">
                    Resume
                  </a>
                </li>
                <li>
                  <Link to="/work" className="hover:opacity-60 transition-opacity">
                    Work Archive
                  </Link>
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.late.rides"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-60 transition-opacity">
                    LATE Rides App
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Trending 3/4-Clipped Name Watermark Flush at Bottom */}
        <div className="mt-16 select-none text-center">
          <p className="mb-4 font-sans text-xs text-[#787876]">
            &copy; {new Date().getFullYear()} Supriya Maurya · Bangalore, India
          </p>
          <div className="h-[42px] sm:h-[104px] md:h-[136px] lg:h-[168px] overflow-hidden">
            <p className="font-sans font-black uppercase tracking-[0.04em] sm:tracking-[0.06em] leading-[0.82] text-[15vw] sm:text-[138px] md:text-[182px] lg:text-[224px] text-black/[0.06] dark:text-white/[0.05]">
              SUPRIYA
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
