"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  FileText,
  Printer,
  ShieldCheck,
  Users,
  ZoomIn,
  X,
  Mail,
  CheckCircle2,
} from "lucide-react";
import type { ProductWithCategory } from "@/types/store";
import { ProductCard } from "./ProductCard";
import { BuyButton } from "./BuyButton";
import { calculateDiscountPercent, formatBRL } from "@/lib/format";
import {
  gsap,
  MOTION_OK,
  useGSAP,
  usePageMotion,
  useRevealBatch,
} from "@/lib/motion";

interface ProductDetailClientProps {
  product: ProductWithCategory;
  related: ProductWithCategory[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const allImages = Array.from(
    new Set([product.coverImageLarge, ...product.galleryImages])
  );
  const [activeImage, setActiveImage] = useState(allImages[0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const relatedRef = useRef<HTMLDivElement>(null);

  const discountPercent = calculateDiscountPercent(
    product.priceCents,
    product.originalPriceCents
  );

  usePageMotion(rootRef);
  useRevealBatch(relatedRef, "[data-card]");

  // Troca suave da imagem principal.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          imageRef.current,
          { autoAlpha: 0.2, scale: 1.04 },
          { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power2.out" }
        );
      });
      return () => mm.revert();
    },
    { dependencies: [activeImage] }
  );

  // Entrada do lightbox.
  useGSAP(
    () => {
      if (!lightboxOpen || !lightboxRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(lightboxRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 });
        gsap.fromTo(
          "[data-lightbox-panel]",
          { scale: 0.92, y: 20 },
          { scale: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }
        );
      });
      return () => mm.revert();
    },
    { dependencies: [lightboxOpen], scope: lightboxRef }
  );

  // Fecha o lightbox com Esc.
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightboxOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  return (
    <div ref={rootRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav
        data-hero-item
        className="flex items-center flex-wrap gap-1.5 text-xs font-medium text-[#57534E] mb-8"
        aria-label="Navegação estrutural"
      >
        <Link href="/" className="hover:text-[#1C1917]">
          Início
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href={`/?categoria=${product.categorySlug}#catalogo`}
          className="hover:text-[#1C1917]"
        >
          {product.categoryName}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#1C1917] font-semibold truncate">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Galeria */}
        <div data-hero-item className="lg:col-span-6 space-y-4 min-w-0">
          <div className="bg-white rounded-[2rem] p-4 sm:p-5 border border-[#EDE4D6] paper-frame-shadow">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#FFF4DE] border border-[#EDE4D6]">
              <img
                ref={imageRef}
                src={activeImage}
                alt={product.title}
                className="w-full h-full object-cover cursor-zoom-in"
                onClick={() => setLightboxOpen(true)}
              />

              {discountPercent && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F26B5B] text-white text-xs font-bold shadow-sm">
                  -{discountPercent}% OFF
                </span>
              )}

              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 hover:bg-white text-[#1C1917] text-xs font-bold shadow-md border border-[#EDE4D6] cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5 text-[#3B82F6]" />
                Ampliar
              </button>
            </div>

            {allImages.length > 1 && (
              <div className="flex flex-wrap items-center gap-2.5 mt-4">
                {allImages.map((image, idx) => (
                  <button
                    key={image}
                    onClick={() => setActiveImage(image)}
                    className={`w-16 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImage === image
                        ? "border-[#F26B5B] ring-2 ring-[#F26B5B]/20"
                        : "border-[#EDE4D6] opacity-75 hover:opacity-100"
                    }`}
                    aria-label={`Ver prévia ${idx + 1}`}
                  >
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Compra */}
        <div className="lg:col-span-6 space-y-6 min-w-0">
          <div data-hero-item className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#EDE4D6] text-xs font-bold text-[#1C1917]">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: product.categoryAccent }}
                />
                {product.categoryName}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#22A559]/12 text-[#166534] text-xs font-bold">
                PDF para imprimir
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917] leading-tight">
              {product.title}
            </h1>

            <p className="text-base text-[#57534E] leading-relaxed">{product.subtitle}</p>
          </div>

          <div
            data-hero-item
            className="bg-white rounded-3xl p-6 border border-[#EDE4D6] space-y-5 paper-frame-shadow"
          >
            <div>
              {product.originalPriceCents && (
                <span className="block text-sm text-[#57534E] line-through">
                  De {formatBRL(product.originalPriceCents)}
                </span>
              )}
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-4xl font-bold text-[#1C1917]">
                  {formatBRL(product.priceCents)}
                </span>
                <span className="text-xs text-[#57534E]">pagamento único</span>
              </div>
            </div>

            <BuyButton
              caktoUrl={product.caktoUrl}
              label="Comprar agora"
              className="w-full py-4 px-5 rounded-full bg-[#22A559] hover:bg-[#1C9450] text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 shadow-[0_10px_24px_-10px_rgba(34,165,89,0.8)]"
            />

            <ul className="space-y-2 text-xs text-[#57534E]">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#22A559] shrink-0" />
                Pagamento no checkout seguro da Cakto (Pix ou cartão)
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                Acesso aos PDFs enviado para o seu e-mail
              </li>
            </ul>
          </div>

          <div data-reveal className="bg-white rounded-3xl p-6 border border-[#EDE4D6]">
            <h2 className="font-display text-lg font-bold text-[#1C1917] mb-4">
              O que você recebe
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#FFFBF5] border border-[#EDE4D6]">
                <div className="flex items-center gap-1.5 text-xs text-[#57534E] mb-1">
                  <FileText className="w-3.5 h-3.5 text-[#3B82F6]" />
                  Páginas
                </div>
                <p className="text-sm font-bold text-[#1C1917]">
                  {product.pageCount} desenhos
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FFFBF5] border border-[#EDE4D6]">
                <div className="flex items-center gap-1.5 text-xs text-[#57534E] mb-1">
                  <Printer className="w-3.5 h-3.5 text-[#F26B5B]" />
                  Formato
                </div>
                <p className="text-sm font-bold text-[#1C1917]">
                  PDF • {product.paperFormat}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FFFBF5] border border-[#EDE4D6]">
                <div className="flex items-center gap-1.5 text-xs text-[#57534E] mb-1">
                  <Users className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  Indicação
                </div>
                <p className="text-sm font-bold text-[#1C1917]">
                  {product.ageRecommendation}
                </p>
              </div>
            </div>

            {product.highlights.length > 0 && (
              <ul className="mt-4 space-y-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-[#1C1917]">
                    <CheckCircle2 className="w-4 h-4 text-[#22A559] shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <section
        data-reveal
        className="mt-14 bg-white rounded-3xl p-7 sm:p-9 border border-[#EDE4D6]"
      >
        <h2 className="font-display text-2xl font-bold text-[#1C1917] mb-3">
          Sobre esta coleção
        </h2>
        <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-4xl">
          {product.description}
        </p>
        <div className="mt-6 pt-6 border-t border-[#EDE4D6] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#57534E]">
          <div>
            <strong className="block text-[#1C1917] mb-1">Papel recomendado</strong>
            Sulfite A4 comum (75 a 90 g) para lápis de cor e giz de cera.
          </div>
          <div>
            <strong className="block text-[#1C1917] mb-1">Uso</strong>
            Pessoal, em família e em sala de aula. Imprima quantas vezes quiser.
          </div>
          <div>
            <strong className="block text-[#1C1917] mb-1">Como abrir</strong>
            Arquivo PDF que abre no celular, no computador ou na papelaria.
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#EDE4D6]">
          <h2
            data-reveal
            className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mb-7"
          >
            Você também pode gostar
          </h2>
          <div
            ref={relatedRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {related.map((rel) => (
              <ProductCard key={rel.slug} product={rel} />
            ))}
          </div>
        </section>
      )}

      {lightboxOpen && (
        <div
          ref={lightboxRef}
          className="fixed inset-0 z-[70] bg-[#1C1917]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Imagem ampliada"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white text-[#1C1917] flex items-center justify-center shadow-lg cursor-pointer"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            data-lightbox-panel
            className="max-w-3xl max-h-[90vh] bg-white p-3 sm:p-4 rounded-3xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage}
              alt={product.title}
              className="max-h-[82vh] w-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
