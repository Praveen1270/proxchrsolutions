"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function Logo() {
  return (
    <img
      src="/logo.png"
      alt="PROXC HR Solutions LLP"
      className="h-10 sm:h-12 md:h-14 w-auto shrink-0 object-contain"
    />
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header>
      <div className="bg-[#1B3A7A] text-white text-[11px] sm:text-sm py-1.5 sm:py-2">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1 truncate">
            <Clock size={12} className="hidden sm:block" />
            <span className="hidden sm:inline">Monday to Friday</span>
            <span className="sm:hidden">Mon-Fri</span>
            <span>9am - 5pm</span>
          </span>
          <span className="flex items-center gap-1 shrink-0">
            <Phone size={12} className="hidden sm:block" />
            <a href="tel:+919505083136" className="hover:text-[#00BFFF] whitespace-nowrap">95050 83136</a>
            <span className="mx-0.5 opacity-50 hidden sm:inline">|</span>
            <a href="tel:+917780644420" className="hover:text-[#00BFFF] whitespace-nowrap hidden sm:inline">77806 44420</a>
          </span>
        </div>
      </div>

      <nav
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" className="flex items-center max-w-[160px] sm:max-w-[200px] md:max-w-none">
              <Logo />
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "text-[#00BFFF]"
                      : "text-gray-700 hover:text-[#00BFFF]"
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.span
                      layoutId="underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#00BFFF]"
                    />
                  )}
                </Link>
              ))}
              <Link
                href="/contact"
                className="bg-[#00BFFF] text-[#1B3A7A] px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#33CCFF] transition-colors"
              >
                Get Free Consultation
              </Link>
            </div>

            <button
              className="md:hidden p-2 text-[#1B3A7A]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t"
            >
              <div className="px-4 py-4 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block text-sm font-medium py-2 ${
                      pathname === link.href ? "text-[#00BFFF]" : "text-gray-700"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="block text-center bg-[#00BFFF] text-[#1B3A7A] px-5 py-2.5 rounded-full text-sm font-bold"
                >
                  Get Free Consultation
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
