import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          TechNova
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li>
            <a href="#home" className="hover:text-blue-600 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
          </li>

          <li>
            <a href="#services" className="hover:text-blue-600 transition">
              Services
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Login Button */}
        <Link
          to="/login"
          className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 pb-4">
          <a
            href="#home"
            className="block py-2 hover:text-blue-600"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>

          <a
            href="#about"
            className="block py-2 hover:text-blue-600"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>

          <a
            href="#services"
            className="block py-2 hover:text-blue-600"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>

          <a
            href="#contact"
            className="block py-2 hover:text-blue-600"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>

          <Link
            to="/login"
            className="block mt-3 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;