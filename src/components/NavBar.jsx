import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

// One list for desktop and mobile. Add a page here and it shows up in both.
// highlight: "vice" gives the link the GTA VI pink instead of gold.
const LINKS = [
  { to: "/", label: "Home" },
  { to: "/gta6", label: "GTA VI", highlight: "vice" },
  { to: "/gallery", label: "Gallery" },
  { to: "/vault", label: "Vault" },
];

const CTA = { to: "/resources", label: "Operative Tools" };

const linkStyles =
  (highlight) =>
  ({ isActive }) => {
    const base =
      "text-[10px] uppercase tracking-[0.3em] transition-all duration-300 no-underline";

    if (highlight === "vice") {
      return `${base} ${
        isActive
          ? "text-vice-pink! drop-shadow-[0_0_6px_var(--color-vice-pink-glow)] font-black"
          : "text-vice-pink/80 hover:text-vice-pink font-bold"
      }`;
    }

    return `${base} ${
      isActive
        ? "text-accent! drop-shadow-[0_0_4px_var(--color-accent)] font-black"
        : "text-gray-400 hover:text-accent"
    }`;
  };

const ctaStyles =
  "inline-block bg-accent text-black! border border-accent font-black uppercase no-underline hover:bg-white hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-95 transition-all";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <nav
      className="fixed top-0 z-100 w-full bg-bg/30 backdrop-blur-xl border-b border-accent/10"
      style={{
        "--color-accent": "#d4af37",
        "--accent": "#d4af37",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
        <NavLink
          to="/"
          onClick={close}
          className="text-white! text-xl font-black tracking-[0.2em] uppercase group no-underline"
        >
          STELLA
          <span className="text-accent! group-hover:text-white transition-colors">
            CREW
          </span>
        </NavLink>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-10">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkStyles(l.highlight)}>
              {l.label}
            </NavLink>
          ))}
          <NavLink
            to={CTA.to}
            className={`${ctaStyles} px-5 py-2 text-[10px] tracking-widest`}
          >
            {CTA.label}
          </NavLink>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="text-accent p-2 focus:outline-none"
          >
            {isOpen ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden absolute top-full left-0 w-full bg-[#0d0d0d] border-b border-accent/20 flex flex-col items-center py-12 gap-8 animate-in fade-in slide-in-from-top-4 duration-300"
        >
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={close}
              className={linkStyles(l.highlight)}
            >
              {l.label}
            </NavLink>
          ))}
          <NavLink
            to={CTA.to}
            onClick={close}
            className={`${ctaStyles} mt-4 px-10 py-4 text-[10px] tracking-[0.2em]`}
          >
            {CTA.label}
          </NavLink>
        </div>
      )}
    </nav>
  );
}