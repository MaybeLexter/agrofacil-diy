"use client";

import { Sprout, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top decorative bar */}
      <div className="h-1 w-full bg-gradient-to-r from-forest-800 via-forest-600 to-terra-500" />

      <div className="bg-forest-900/95 backdrop-blur-sm shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-forest-700 border border-forest-600 shadow-inner">
                <Sprout className="w-5 h-5 sm:w-6 sm:h-6 text-cream-100" />
              </div>
              <div className="flex flex-col leading-tight">
                <span
                  className="text-lg sm:text-xl font-bold text-cream-100 tracking-tight"
                  style={{ fontFamily: "var(--font-playfair, serif)" }}
                >
                  AgroFácil
                  <span className="text-terra-400 ml-1">DIY</span>
                </span>
                <span className="text-[10px] sm:text-xs text-forest-300 font-medium tracking-widest uppercase">
                  Ferramentas para o Campo
                </span>
              </div>
            </div>

            {/* Desktop nav */}
            <nav className="hidden sm:flex items-center gap-6">
              <a
                href="#tutoriais"
                className="text-sm text-forest-200 hover:text-cream-100 transition-colors font-medium"
              >
                Tutoriais
              </a>
              <a
                href="#sobre"
                className="text-sm text-forest-200 hover:text-cream-100 transition-colors font-medium"
              >
                Sobre
              </a>
              <a
                href="#tutoriais"
                className="flex items-center gap-2 px-4 py-2 bg-terra-500 hover:bg-terra-600 text-white text-sm font-semibold rounded-lg transition-colors shadow"
              >
                <Sprout className="w-4 h-4" />
                Começar Agora
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden flex items-center justify-center w-9 h-9 rounded-lg text-forest-200 hover:text-cream-100 hover:bg-forest-800 transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile menu dropdown */}
          {mobileMenuOpen && (
            <div className="sm:hidden border-t border-forest-700 py-3 pb-4 flex flex-col gap-2">
              <a
                href="#tutoriais"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2 py-2 text-sm text-forest-200 hover:text-cream-100 font-medium rounded-lg hover:bg-forest-800 transition-colors"
              >
                Tutoriais
              </a>
              <a
                href="#sobre"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2 py-2 text-sm text-forest-200 hover:text-cream-100 font-medium rounded-lg hover:bg-forest-800 transition-colors"
              >
                Sobre
              </a>
              <a
                href="#tutoriais"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2 mt-1 bg-terra-500 hover:bg-terra-600 text-white text-sm font-semibold rounded-lg transition-colors w-full justify-center"
              >
                <Sprout className="w-4 h-4" />
                Começar Agora
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
