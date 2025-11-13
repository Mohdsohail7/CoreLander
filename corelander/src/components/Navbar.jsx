import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { label: "Home", href: "#hero", id: "hero" },
    { label: "About", href: "#about", id: "about" },
    { label: "Capabilities", href: "#capabilities", id: "capabilities" },
    { label: "Highlights", href: "#highlights", id: "highlights" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section, div[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0c0c0c]/90 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#hero"
          className="text-2xl font-bold text-white hover:text-accent transition-colors"
        >
          Vyom<span className="text-accent">Garud</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-8 text-gray-300 relative">
          {navItems.map((item, idx) => (
            <li key={idx} className="relative group">
              <a
                href={item.href}
                className={`pb-1 transition-colors duration-300 ${
                  activeSection === item.id
                    ? "text-accent font-semibold"
                    : "hover:text-accent"
                }`}
              >
                {item.label}
              </a>

              {/* Glowing radar underline */}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute left-0 bottom-0 h-[2px] w-full bg-accent shadow-[0_0_8px_#ff7b00] rounded-full"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden md:inline-block bg-accent text-black font-semibold py-2 px-5 rounded-md hover:bg-orange-500 transition-all"
        >
          Contact
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-accent text-3xl focus:outline-none"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0c0c0c]/95 text-center py-4 border-t border-gray-700">
          <ul className="space-y-4 text-gray-300">
            {navItems.map((item, idx) => (
              <li key={idx}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-2 transition-colors ${
                    activeSection === item.id
                      ? "text-accent font-semibold"
                      : "hover:text-accent"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-block bg-accent text-black font-semibold py-2 px-6 rounded-md hover:bg-orange-500 transition-all"
              >
                Get in Touch
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.nav>
  );
}
