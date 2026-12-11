import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-teal-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#about" className="flex items-center">
            <span className="text-2xl font-bold text-white bg-white/20 px-3 py-1 rounded-lg">
              {profile.initials}
            </span>
            <span className="hidden md:block ml-4 text-white font-semibold text-lg">
              {profile.name}
            </span>
          </a>

          {/* Desktop navigation */}
          <ul className="hidden md:flex space-x-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-white hover:text-teal-100 px-3 py-2 rounded-md text-sm font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-teal-100 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-3 space-y-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-white hover:bg-white/10 block px-3 py-2 rounded-md"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
