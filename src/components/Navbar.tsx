"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SocialLinks } from "./SocialIcons";

const LINKS = [
  { href: "/#catalogo", label: "Coleções" },
  { href: "/#pacote", label: "Pacote completo" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#duvidas", label: "Dúvidas" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-[#FFFBF5]/90 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(28,25,23,0.18)]"
          : "bg-[#FFFBF5]"
      }`}
    >
      <div className="bg-[#2E1F6B] text-white text-[11px] sm:text-xs py-2 px-4 text-center font-medium">
        Produto 100% digital em PDF • Imprima quantas vezes quiser
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="Mundo de Colorir, início">
          <span className="sm:hidden">
            <BrandLogo size="sm" />
          </span>
          <span className="hidden sm:inline">
            <BrandLogo size="md" />
          </span>
        </Link>

        <nav
          className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-[#3F3A36]"
          aria-label="Navegação principal"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#1C1917] transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-[#F26B5B] after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <SocialLinks size={34} className="hidden xl:flex mr-1" />
          <Link
            href="/#pacote"
            className="inline-flex items-center gap-2 whitespace-nowrap px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#22A559] hover:bg-[#1C9450] text-white text-sm sm:text-[15px] font-bold shadow-[0_6px_16px_-6px_rgba(34,165,89,0.7)] transition-all hover:-translate-y-0.5"
          >
            <span className="sm:hidden">Comprar</span>
            <span className="hidden sm:inline">Quero o meu agora!</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center border border-[#E8E3DC] bg-white text-[#1C1917] cursor-pointer"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="lg:hidden bg-white border-t border-[#E8E3DC] px-4 py-3"
          aria-label="Navegação principal"
        >
          <div className="flex flex-col gap-1 text-base font-semibold text-[#1C1917]">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-3 rounded-xl hover:bg-[#FFF4DE]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <SocialLinks size={38} className="px-3 pt-3 pb-1" />
        </nav>
      )}
    </header>
  );
}
