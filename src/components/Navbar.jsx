
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Overview", href: "#overview" },
    { name: "Features", href: "#features" },
    { name: "Showcase", href: "#showcase" }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-100">

      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-extrabold text-[#172438]"
        >
          BMDU<span className="text-[#1266A8]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-9">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-slate-600 hover:text-[#1266A8] transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="https://digitalutilization.com/"
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-[#1266A8] text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#0e548c] transition"
        >
          Let's Talk
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#172438] p-2"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-5">

          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-slate-700 hover:text-[#1266A8]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="https://digitalutilization.com/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[#1266A8] font-bold"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>
      )}

    </header>
  );
}

export default Navbar;
