function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-3">
        
        {/* Company */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400 mb-4">
            TechNova
          </h2>
          <p className="text-gray-300">
            Building innovative, responsive, and scalable web applications
            for businesses worldwide.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Quick Links
          </h2>

          <ul className="space-y-2">
            <li>
              <a href="#home" className="hover:text-blue-400 transition">
                Home
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-blue-400 transition">
                About
              </a>
            </li>

            <li>
              <a href="#services" className="hover:text-blue-400 transition">
                Services
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-blue-400 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Contact Information
          </h2>

          <p className="text-gray-300 mb-2">
            📧 info@technova.com
          </p>

          <p className="text-gray-300">
            📞 +91 98765 43210
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
        © 2026 TechNova. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;