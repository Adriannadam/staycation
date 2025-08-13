// File: src/components/Header.jsx
import React from "react";
// 1. Impor 'Link' dari react-router-dom
import { Link } from "react-router-dom";

const Header = () => {
  // Fungsi helper NavLink tetap sama untuk link lainnya
  const NavLink = ({ href, children }) => (
    <li>
      <a
        href={href}
        className="px-4 py-2 rounded-md text-base text-gray-400 hover:text-blue-500 transition-colors duration-300"
      >
        {children}
      </a>
    </li>
  );

  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="container mx-auto px-4 py-8 flex justify-between items-center">
        {/* 2. Ganti Logo <a> menjadi <Link> */}
        <Link to="/" className="text-2xl font-medium">
          <span className="text-brand-blue">Stay</span>
          <span className="text-brand-dark-blue">cation</span>
        </Link>

        {/* Navigation */}
        <nav>
          <ul className="flex items-center space-x-2 md:space-x-4">
            {/* 3. Ganti NavLink "Home" menjadi <li> dan <Link> */}
            <li>
              <Link
                to="/"
                // Kelas ini dibuat agar mirip dengan gaya "isActive" Anda sebelumnya
                className="px-4 py-2 rounded-md text-base text-blue-500 hover:text-blue-500 transition-colors duration-300"
              >
                Home
              </Link>
            </li>
            {/* Link lainnya tetap sama untuk anchor link di landing page */}
            <NavLink href="/#categories">Browse by</NavLink>
            <NavLink href="/#testimonial">Stories</NavLink>
            <NavLink href="#">Agents</NavLink>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
