import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Exercises", href: "#exercises" },
  { label: "Categories", href: "#categories" },
  { label: "Memberships", href: "#memberships" },
  { label: "Trainers", href: "#trainers" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMobileMenu() {
    setMenuOpen(false);
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        backgroundColor: "oklch(0.13 0.005 260)",
        borderColor: "oklch(0.25 0.01 260)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2"
          data-ocid="nav.link"
        >
          <div
            className="w-8 h-8 rounded flex items-center justify-center"
            style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
          >
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span
            className="font-heading font-bold text-lg tracking-wider"
            style={{ color: "white" }}
          >
            FITMOTION
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-body font-medium tracking-wider uppercase transition-colors duration-200 hover:text-white"
              style={{ color: "oklch(0.72 0.01 260)" }}
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Button
            className="hidden sm:inline-flex gym-btn-orange font-heading font-semibold px-5 py-2 text-sm rounded-none"
            style={{ backgroundColor: "oklch(0.65 0.18 45)", color: "white" }}
            asChild
          >
            <a href="#memberships" data-ocid="nav.primary_button">
              JOIN NOW
            </a>
          </Button>
          <button
            type="button"
            className="lg:hidden p-2 text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden px-4 pb-4 pt-2 border-t"
          style={{
            backgroundColor: "oklch(0.13 0.005 260)",
            borderColor: "oklch(0.25 0.01 260)",
          }}
          data-ocid="nav.panel"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2.5 text-sm font-body font-medium tracking-wider uppercase transition-colors duration-200 hover:text-white"
              style={{ color: "oklch(0.72 0.01 260)" }}
              onClick={closeMobileMenu}
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="block w-full mt-3 gym-btn-orange text-center py-2.5 px-4 font-heading font-semibold text-sm tracking-widest rounded-none text-white"
            style={{ backgroundColor: "oklch(0.65 0.18 45)" }}
            onClick={() => {
              closeMobileMenu();
              window.location.href = "#memberships";
            }}
            data-ocid="nav.primary_button"
          >
            JOIN NOW
          </button>
        </div>
      )}
    </header>
  );
}
