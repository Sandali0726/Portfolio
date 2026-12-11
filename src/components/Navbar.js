import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { profile } from "../data";
import useTheme from "../useTheme";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "volunteering", label: "Volunteering" },
  { id: "contact", label: "Contact" },
];

const cvUrl = `${process.env.PUBLIC_URL}/${profile.cv}`;

export default function Navbar() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [theme, toggleTheme] = useTheme();

  // Highlight the link of the section currently in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Stop the page scrolling behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
  }, [isMenuOpen]);

  const linkClass = (id) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      active === id
        ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
        : "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
    }`;

  const ThemeButton = (
    <button
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      className="p-2 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  );

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-white/90 dark:bg-black/90 backdrop-blur border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a
              href="#about"
              className="whitespace-nowrap text-xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent"
            >
              {profile.name}
            </a>

            {/* Desktop navigation */}
            <ul className="hidden xl:flex items-center space-x-1">
              {links.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className={linkClass(link.id)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden xl:flex items-center gap-3">
              {ThemeButton}
              <a
                href={cvUrl}
                download
                className="whitespace-nowrap inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            </div>

            {/* Mobile controls */}
            <div className="flex xl:hidden items-center gap-2">
              {ThemeButton}
              <button
                onClick={() => setMenuOpen(true)}
                className="p-2 text-gray-700 dark:text-gray-300"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile slide-in menu (outside <nav>: its backdrop blur would trap a fixed panel) */}
      <div
        className={`xl:hidden fixed inset-0 z-[60] ${isMenuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!isMenuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            isMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute right-0 top-0 h-full w-72 max-w-[80%] bg-white dark:bg-gray-950 border-l border-gray-200 dark:border-gray-800 p-6 flex flex-col transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            onClick={() => setMenuOpen(false)}
            className="self-end p-2 text-gray-700 dark:text-gray-300"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="mt-4 flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className={`${linkClass(link.id)} text-base`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={cvUrl}
            download
            className="mt-8 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600"
          >
            <Download className="h-4 w-4" /> Download CV
          </a>
        </div>
      </div>
    </>
  );
}
