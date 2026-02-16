"use client";

import { useState, useEffect } from "react"; 
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (open) setOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* LOGO ONLY */}
        <a href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="PT Nusantara Konsultan Logo"
            width={400}
            height={120}
            className="h-20 md:h-24 w-auto object-contain"
            priority
          />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-blue-900">
          <a href="#about" className="hover:text-blue-600 transition">
            About
          </a>

          <a href="#approach" className="hover:text-blue-600 transition">
            Approach
          </a>

          <a href="#services" className="hover:text-blue-600 transition">
            Services
          </a>

          <a href="#clients" className="hover:text-blue-600 transition">
            Clients
          </a>

          <a
            href="#contact"
            className="px-5 py-2.5 bg-blue-800 text-white rounded-md hover:bg-blue-700 transition"
          >
            Consultation
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-blue-900"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[500px] border-t border-blue-100" : "max-h-0"
        }`}
      >
        <div className="bg-white px-6 py-6 space-y-5 text-blue-900 text-base font-medium shadow-sm">
          <a href="#about" onClick={() => setOpen(false)} className="block">
            About
          </a>

          <a href="#approach" onClick={() => setOpen(false)} className="block">
            Approach
          </a>

          <a href="#services" onClick={() => setOpen(false)} className="block">
            Services
          </a>

          <a href="#clients" onClick={() => setOpen(false)} className="block">
            Clients
          </a>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block mt-6 px-5 py-3 bg-blue-800 text-white rounded-md text-center"
          >
            Consultation
          </a>
        </div>
      </div>
    </nav>
  );
}
