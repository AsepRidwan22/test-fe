import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import Logo from "../assets/logo.svg";
import { a } from "framer-motion/client";

const Topbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isBlog = location.pathname === "/blog";

  const navItems = ["Home", "Talenta", "Klien", "Mentor", "Kontak"];

  return (
    <header className="bg-background-overlay shadow-custom-light w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src={Logo} alt="Logo" className="w-5 h-5" />
            <span className="font-bold text-lg text-font-primary">
              Vortex
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-font-primary font-semibold hover:text-primary"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Sign In / Up Button */}
          <div className="hidden md:flex">
            {isHome || isBlog ? 
              (
                <a href="/signin" className="href">
                  <button className="bg-primary text-font-light px-5 py-2 rounded-full font-semibold text-sm hover:bg-primary-600">Sign In</button>
                </a>
              )
              : (
                <button className="bg-primary text-font-light px-5 py-2 rounded-full font-semibold text-sm hover:bg-primary-600">Sign Up</button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-gray-50 shadow-sm">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="block text-center text-font-primary font-medium py-1 hover:text-primary-600"
            >
              {item}
            </a>
          ))}
          {isHome || isBlog ? (
            <button className="w-full bg-primary text-white px-4 py-2 rounded-full font-semibold text-sm mt-2 hover:bg-primary-600">
              Sign In
            </button>
          ) : (
            <button className="w-full bg-primary text-white px-4 py-2 rounded-full font-semibold text-sm mt-2 hover:bg-primary-600">
              Sign Up
            </button>
          )}

        </div>
      )}
    </header>
  );
};

export default Topbar;
