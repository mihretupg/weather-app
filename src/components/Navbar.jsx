import React, { useState } from "react";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gray-200 dark:bg-gray-900 shadow-md transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">
          City Weather
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-4 items-center">
          <a href="#" className="text-gray-800 dark:text-white hover:underline">
            Home
          </a>
          <a href="#" className="text-gray-800 dark:text-white hover:underline">
            About
          </a>
          <a href="#" className="text-gray-800 dark:text-white hover:underline">
            Contact
          </a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-gray-800 text-white dark:bg-gray-200 dark:text-black px-3 py-1 rounded shadow text-sm"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-gray-800 text-white dark:bg-gray-200 dark:text-black px-3 py-1 rounded shadow text-sm"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="ml-2 text-gray-800 dark:text-white focus:outline-none"
          >
            {menuOpen ? "✖️" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-gray-200 dark:bg-gray-900 px-4 pb-4 space-y-2 transition-colors duration-500">
          <a
            href="#"
            className="block text-gray-800 dark:text-white hover:underline"
          >
            Home
          </a>
          <a
            href="#"
            className="block text-gray-800 dark:text-white hover:underline"
          >
            About
          </a>
          <a
            href="#"
            className="block text-gray-800 dark:text-white hover:underline"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
