import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Exhibitions", path: "/about" },
  { label: "Collection", path: "/gallery" },
  { label: "Visit Info", path: "/visit" },
  { label: "Tickets", path: "/tickets" },
];

export default function MuseumHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      <header className="relative z-50 flex items-center justify-between px-6 md:px-10 py-5">
        <button
          onClick={() => setMenuOpen(true)}
          className="text-foreground hover:text-museum-red transition-colors duration-300 text-lg leading-none"
          aria-label="Open menu"
        >
          +
        </button>

        <Link to="/" className="font-accent text-2xl italic text-foreground tracking-wide">
          Abh
        </Link>

        {/* Show full nav only on non-home pages */}
        {!isHome ? (
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}

        <Link to="/tickets" className="nav-link">
          Tickets
        </Link>
      </header>

      {/* Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            style={{ background: "hsla(20, 10%, 12%, 0.95)" }}
          >
            <motion.button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-8 text-2xl transition-colors duration-300"
              style={{ color: "hsl(var(--museum-cream))" }}
              whileHover={{ rotate: 45 }}
            >
              ✕
            </motion.button>

            <nav className="flex flex-col items-center gap-8">
              {[{ label: "Home", path: "/" }, ...navItems].map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-4xl md:text-6xl transition-colors duration-300 hover:text-museum-red"
                    style={{ color: location.pathname === item.path ? "hsl(var(--museum-red))" : "hsl(var(--museum-cream))" }}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
