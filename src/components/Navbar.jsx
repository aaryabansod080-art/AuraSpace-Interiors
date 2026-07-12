import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-[#C8A97E] font-semibold"
      : "text-white hover:text-[#C8A97E] transition duration-300";

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#1F2937] shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-[#C8A97E]"
        >
          AuraSpace
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <NavLink to="/services" className={navLinkClass}>
            Services
          </NavLink>

          <NavLink to="/portfolio" className={navLinkClass}>
            Portfolio
          </NavLink>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>

          <Link
            to="/contact"
            className="bg-[#C8A97E] text-[#1F2937] px-5 py-2 rounded-lg font-semibold hover:bg-white transition duration-300"
          >
            Book Consultation
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1F2937] px-6 pb-6 flex flex-col gap-5">

          <NavLink
            to="/"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>

          <NavLink
            to="/services"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </NavLink>

          <NavLink
            to="/portfolio"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Portfolio
          </NavLink>

          <NavLink
            to="/contact"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="bg-[#C8A97E] text-[#1F2937] text-center py-3 rounded-lg font-semibold hover:bg-white transition"
          >
            Book Consultation
          </Link>

        </div>
      )}
    </nav>
  );
}

export default Navbar;