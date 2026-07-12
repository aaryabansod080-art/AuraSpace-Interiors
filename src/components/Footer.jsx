import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="bg-[#1F2937] text-white pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-[#C8A97E]">
            AuraSpace
          </h2>

          <p className="mt-4 text-gray-300 leading-7">
            Designing elegant and functional interiors that transform
            houses into beautiful homes.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-3">
            

            <li>
              <Link to="/about" className="text-gray-300 hover:text-[#C8A97E] transition">
                About
              </Link>
            </li>

            <li>
              <Link to="/services" className="text-gray-300 hover:text-[#C8A97E] transition">
                Services
              </Link>
            </li>

            <li>
              <Link to="/portfolio" className="text-gray-300 hover:text-[#C8A97E] transition">
                Portfolio
              </Link>
            </li>

            <li>
              <Link to="/contact" className="text-gray-300 hover:text-[#C8A97E] transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Services</h3>

          <ul className="space-y-3 text-gray-300">
            <li>Residential Interior</li>
            <li>Commercial Interior</li>
            <li>Space Planning</li>
            <li>Furniture Design</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>

          <p className="text-gray-300">📍 Nagpur, Maharashtra</p>
          <p className="text-gray-300 mt-3">📧 info@auraspace.com</p>
          <p className="text-gray-300 mt-3">📞 +91 93733 60649</p>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
        © 2026 AuraSpace Interiors. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;