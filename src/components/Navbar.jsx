import { Link, NavLink } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Categories",
      path: "/categories",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive
        ? "text-orange-600"
        : "text-slate-600 hover:text-orange-600"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-xl font-black tracking-tight text-slate-950"
        >
          Blog<span className="text-orange-500">Space</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={navLinkClass}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Search */}
        <Link
          to="/search"
          className="hidden h-10 w-10 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-orange-50 hover:text-orange-600 md:flex"
          aria-label="Search"
        >
          <Search size={20} />
        </Link>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/search"
            onClick={() => setMenuOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-600 hover:bg-orange-50 hover:text-orange-600"
            aria-label="Search"
          >
            <Search size={20} />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full !bg-white !text-slate-700 hover:!bg-orange-50 hover:!text-orange-600"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav className="mx-auto max-w-7xl px-5 py-4 sm:px-6">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? "!bg-orange-50 !text-orange-600"
                        : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;