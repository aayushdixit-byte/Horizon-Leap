// src/components/Navbar.js
"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import logo from "../../public/assets/horizon_logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Expanded links specifically for full mobile navigation visibility
  const mobileLinks = [
    { name: "Home", href: "#" },
    { name: "Services", href: "#services" },
    { name: "Results", href: "#results" },
    { name: "Process", href: "#process" },
    { name: "About", href: "#about" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#000000]/95 border-b border-white/5 px-6 pt-1">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            src={logo}
            alt="Horizon-Leap Logo"
            className="h-24 w-auto"
            priority // Ensures the logo loads immediately
          />
        </Link>

        {/* Desktop Links - Strictly 3 options with Book Now Highlighted */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#"
            className="text-white/70 hover:text-[#F2D05A] transition-colors text-sm font-semibold"
          >
            Home
          </Link>
          <Link
            href="#services"
            className="text-white/70 hover:text-[#F2D05A] transition-colors text-sm font-semibold"
          >
            Services
          </Link>
          <Link
            href="#contact"
            className="bg-[#D86646] text-white px-6 py-2 rounded-full text-sm font-bold hover:shadow-[0_0_15px_rgba(216,102,70,0.4)] transition-all"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown - Complete 6-item mapping */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {mobileLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-xl text-white font-medium hover:text-[#F2D05A] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="bg-[#D86646] text-white p-4 rounded-xl text-center font-bold text-xl"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
