"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Brain,
  BookOpen,
  CheckCircle2,
  Download,
  Hand,
  Heart,
  Plus,
  Printer,
} from "lucide-react";
import type {
  Category,
  FaqItem,
  ProductWithCategory,
  Testimonial,
} from "@/types/store";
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

interface StorefrontClientProps {
  categories: Category[];
  products: ProductWithCategory[];
  mainProduct: ProductWithCategory;
  testimonials: Testimonial[];
  faq: FaqItem[];
}

const BENEFITS = [
  { icon: Brain, color: "#E2489A", title: "Estimula a", strong: "criatividade" },
  { icon: Hand, color: "#F59E0B", title: "Desenvolve a", strong: "coordenação motora" },
  { icon: BookOpen, color: "#3B82F6", title: "Contribui com o", strong: "aprendizado" },
  { icon: Heart, color: "#F26B5B", title: "Diversão saudável e", strong: "longe das telas" },
];

const STEPS = [
  {
    step: "1",
    accent: "#D9412F",
    title: "Escolha seus desenhos",
    desc: "Veja as coleções por tema ou leve o pacote completo com todos os desenhos e o melhor preço.",
  },
  {
    step: "2",
    accent: "#2563EB",
    title: "Pague no checkout seguro",
    desc: "Você finaliza a compra na Cakto, com Pix ou cartão, em poucos cliques.",
  },
  {
    step: "3",
    accent: "#15803D",
    title: "Receba, imprima e pinte",
    desc: "O acesso aos PDFs chega no seu e-mail. É só imprimir em folha A4 e soltar as cores!",
  },
];

export function StorefrontClient({
  categories,
  products,
  mainProduct,
  testimonials,
  faq,
}: StorefrontClientProps) {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("categoria");
  const [activeCategory, setActiveCategory] = useState(paramCategory || "todos");
  const [lastParamCategory, setLastParamCategory] = useState(paramCategory);

  // Links do rodapé (?categoria=...) atualizam o filtro.
  if (paramCategory !== lastParamCategory) {
    setLastParamCategory(paramCategory);
    if (paramCategory) setActiveCategory(paramCategory);
  }
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const bundleRef = useRef<HTMLElement>(null);

  // A vitrine mostra só os temas avulsos; o pacote completo tem seção própria.
  const singleProducts = useMemo(
    () => products.filter((p) => !p.isBundle),
    [products]
  );
  const themeTabs = useMemo(
    () => [
      { slug: "todos", name: "Todos" },
      ...categories.filter((c) =>
        singleProducts.some((p) => p.categorySlug === c.slug)
      ),
    ],
    [categories, singleProducts]
  );
  // Categoria sem aba (ex.: ?categoria=pacotes) mostra todos os temas.
  const currentTab = themeTabs.some((t) => t.slug === activeCategory)
    ? activeCategory
    : "todos";
  const filteredProducts = useMemo(
    () =>
      currentTab === "todos"
        ? singleProducts
        : singleProducts.filter((p) => p.categorySlug === currentTab),
    [singleProducts, currentTab]
  );
  const bundleDiscount = calculateDiscountPercent(
    mainProduct.priceCents,
    mainProduct.originalPriceCents
  );

  usePageMotion(rootRef);

  // Cards do catálogo: revelam em lote e animam de novo ao trocar o filtro.
  useRevealBatch(gridRef, "[data-card]", [currentTab]);

  // Mosaico do pacote: colunas se movem em sentidos opostos.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-mosaic-col]").forEach((col, i) => {
          gsap.fromTo(
            col,
            { y: i % 2 === 0 ? 40 : -40 },
            {
              y: i % 2 === 0 ? -40 : 40,
              ease: "none",
              scrollTrigger: {
                trigger: bundleRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });
      return () => mm.revert();
    },
    { scope: bundleRef }
  );

  const floatCovers = singleProducts.slice(0, 2);

  return (
    <div ref={rootRef}>
      {/* 1. HERO */}
      <section className="hero-wash overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h1
                data-hero-item
                className="font-brand text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.1rem] font-bold tracking-tight text-[#4B2A9A]"
              >
                Menos telas,
                <br />
                <span className="text-[#E2489A]">
                  mais <span className="highlight-marker">criatividade!</span>
                </span>
              </h1>

              <p
                data-hero-item
                className="text-base sm:text-lg text-[#3F3A36] leading-relaxed max-w-xl"
              >
                Pacotes de desenhos para colorir, prontos para imprimir e
                garantir horas de diversão, aprendizado e criatividade para o
                seu filho ou filha.
              </p>

              <div data-hero-item className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="#pacote"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#22A559] hover:bg-[#1C9450] text-white font-bold text-base shadow-[0_10px_24px_-10px_rgba(34,165,89,0.8)] transition-all hover:-translate-y-0.5"
                >
                  Quero o pacote de desenhos
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#catalogo"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white hover:bg-[#FFF4DE] border border-[#EDE4D6] text-[#1C1917] font-semibold text-base transition-colors"
                >
                  Ver coleções
                </Link>
              </div>

              <div
                data-hero-item
                className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-[#EDE4D6]"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-[#1C1917]">
                  <Download className="w-4 h-4 text-[#22A559] shrink-0" />
                  Acesso por e-mail
                </span>
                <span className="flex items-center gap-2 text-xs font-semibold text-[#1C1917]">
                  <Printer className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  Imprima em A4
                </span>
                <span className="flex items-center gap-2 text-xs font-semibold text-[#1C1917]">
                  <CheckCircle2 className="w-4 h-4 text-[#F26B5B] shrink-0" />
                  Imprima quantas vezes quiser
                </span>
              </div>
            </div>

            <div data-hero-item className="lg:col-span-6 relative px-2 sm:px-6">
              <div className="relative bg-white p-3 sm:p-4 rounded-[2rem] border border-[#EDE4D6] paper-frame-shadow">
                <div className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-[#FFF4DE]">
                  <img
                    data-parallax="0.12"
                    src="/images/hero-criancas-colorindo-1448w.jpg"
                    srcSet="/images/hero-criancas-colorindo-800w.jpg 800w, /images/hero-criancas-colorindo-1448w.jpg 1448w"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    width={1448}
                    height={1086}
                    alt="Duas crianças sorrindo enquanto colorem desenhos impressos com lápis de cor"
                    className="w-full h-[112%] -mt-[6%] object-cover"
                  />
                </div>
              </div>

              {floatCovers.map((p, i) => (
                <Link
                  key={p.slug}
                  href={`/produto/${p.slug}`}
                  data-float
                  className={`hidden sm:block absolute w-28 lg:w-32 bg-white p-1.5 rounded-2xl border border-[#EDE4D6] shadow-xl ${
                    i === 0
                      ? "-bottom-6 left-0 rotate-[-6deg]"
                      : "-top-6 right-0 rotate-[5deg]"
                  }`}
                  aria-label={`Ver ${p.title}`}
                >
                  <img
                    src={p.coverImage}
                    alt=""
                    width={600}
                    height={800}
                    className="w-full aspect-[3/4] object-cover rounded-xl"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. BENEFÍCIOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2">
        <div
          data-reveal
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-5 lg:gap-0 bg-white rounded-3xl border border-[#EDE4D6] p-5 lg:p-6 lg:divide-x divide-[#EDE4D6]"
        >
          {BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.strong} className="flex items-center gap-3 lg:px-6">
                <Icon className="w-7 h-7 shrink-0" style={{ color: b.color }} strokeWidth={2.2} />
                <p className="text-[15px] text-[#3F3A36] leading-snug">
                  {b.title} <strong className="text-[#1C1917]">{b.strong}</strong>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CATÁLOGO */}
      <section id="catalogo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div data-reveal className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-display text-3xl sm:text-[2.6rem] font-bold text-[#1C1917] leading-tight">
            Diversos temas incríveis
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] mt-2">
            Escolha um tema ou leve todos no{" "}
            <Link href="#pacote" className="font-semibold text-[#E2489A] hover:underline">
              pacote completo
            </Link>
            .
          </p>
        </div>

        {/* Abas simples de tema */}
        <div
          data-reveal
          role="tablist"
          aria-label="Temas"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10 text-[15px] font-semibold"
        >
          {themeTabs.map((tab) => {
            const isSelected = currentTab === tab.slug;
            return (
              <button
                key={tab.slug}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(tab.slug)}
                className={`relative py-1.5 cursor-pointer transition-colors ${
                  isSelected ? "text-[#1C1917]" : "text-[#8A817A] hover:text-[#1C1917]"
                }`}
              >
                {tab.name}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full bg-[#F26B5B] origin-center transition-transform duration-300 ${
                    isSelected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* 4. PACOTE COMPLETO */}
      <section id="pacote" ref={bundleRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div
          data-reveal
          className="rounded-[2.25rem] bg-[#2E1F6B] text-white p-7 sm:p-12 overflow-hidden relative"
        >

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-5">
              {bundleDiscount && (
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4CB67]/20 border border-[#F4CB67]/40 text-[#FCE7A6] text-xs font-bold">
                  OFERTA • ECONOMIZE {bundleDiscount}%
                </span>
              )}

              <h2 className="font-brand text-4xl sm:text-5xl font-bold leading-tight">
                {mainProduct.title}
              </h2>

              <p className="text-white/80 text-base leading-relaxed max-w-xl">
                {mainProduct.description}
              </p>

              <ul className="flex flex-wrap gap-2.5 text-sm font-semibold">
                <li className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">
                  ✓ {mainProduct.pageCount} páginas para colorir
                </li>
                {mainProduct.highlights.map((h) => (
                  <li key={h} className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15">
                    ✓ {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <div>
                  {mainProduct.originalPriceCents && (
                    <span className="block text-sm text-white/60 line-through">
                      De {formatBRL(mainProduct.originalPriceCents)}
                    </span>
                  )}
                  <span className="font-display text-4xl font-bold text-white">
                    {formatBRL(mainProduct.priceCents)}
                  </span>
                  <span className="block text-xs text-white/70 font-semibold mt-0.5">
                    pagamento único
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  <BuyButton
                    caktoUrl={mainProduct.caktoUrl}
                    label="Quero o pacote completo"
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#22A559] hover:bg-[#1C9450] text-white font-bold text-base transition-all hover:-translate-y-0.5 shadow-[0_10px_24px_-10px_rgba(34,165,89,0.9)]"
                  />
                  <Link
                    href={`/produto/${mainProduct.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition-colors"
                  >
                    Ver detalhes
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 h-[26rem] sm:h-[30rem] overflow-hidden rounded-3xl">
              {[0, 1].map((col) => (
                <div key={col} data-mosaic-col className="flex flex-col gap-3.5">
                  {singleProducts
                    .filter((_, i) => i % 2 === col)
                    .map((p) => (
                      <img
                        key={p.slug}
                        src={p.coverImage}
                        alt={`Prévia: ${p.title}`}
                        width={600}
                        height={800}
                        loading="lazy"
                        className="w-full aspect-[3/4] object-cover rounded-2xl bg-white p-1.5 shadow-lg"
                      />
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMO FUNCIONA */}
      <section id="como-funciona" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div data-reveal className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-[2.6rem] font-bold text-[#1C1917] leading-tight">
            Da tela para o papel em 3 passos
          </h2>
          <p className="text-sm text-[#57534E] mt-2">
            Sem frete e sem espera: compre, receba no e-mail e imprima.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((item) => (
            <li
              key={item.step}
              data-reveal
              className="bg-white rounded-3xl p-7 border border-[#EDE4D6]"
            >
              <span
                className="flex w-14 h-14 items-center justify-center rounded-full font-display text-2xl font-bold text-white"
                style={{ backgroundColor: item.accent }}
              >
                {item.step}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-[#1C1917]">
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] text-[#4A433E] leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. DEPOIMENTOS (só aparece com depoimentos reais em src/data/catalog.ts) */}
      {testimonials.length > 0 && (
        <section className="bg-[#FFF4DE]/70 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 data-reveal className="font-display text-3xl font-bold text-[#1C1917] mb-10">
              O que as famílias dizem
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <figure
                  key={t.name + t.text}
                  data-reveal
                  className="bg-white rounded-3xl p-6 border border-[#EDE4D6]"
                >
                  <blockquote className="text-sm text-[#1C1917] leading-relaxed">
                    &ldquo;{t.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 pt-4 border-t border-[#EDE4D6] text-sm font-bold text-[#1C1917]">
                    {t.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. DÚVIDAS */}
      <section id="duvidas" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div data-reveal className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-[2.6rem] font-bold text-[#1C1917] leading-tight">
            Perguntas frequentes
          </h2>
        </div>

        <div className="space-y-3">
          {faq.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={item.question}
                data-reveal
                className="bg-white rounded-2xl border border-[#EDE4D6] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#1C1917] cursor-pointer"
                >
                  {item.question}
                  <Plus
                    className={`w-5 h-5 shrink-0 text-[#F26B5B] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-400 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-[#57534E] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. CHAMADA FINAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="hero-wash bg-white rounded-[2.25rem] border border-[#EDE4D6] p-8 sm:p-12 text-center"
        >
          <h2 className="font-brand text-3xl sm:text-5xl font-bold text-[#4B2A9A]">
            Muitos momentos para colorir juntos
          </h2>
          <p className="text-base text-[#57534E] mt-3 max-w-xl mx-auto">
            Garanta o pacote completo e tenha sempre um desenho novo pronto para
            imprimir.
          </p>
          <div className="mt-7 flex justify-center">
            <BuyButton
              caktoUrl={mainProduct.caktoUrl}
              label={`Quero o pacote por ${formatBRL(mainProduct.priceCents)}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#E2489A] hover:bg-[#C93583] text-white font-bold text-base transition-all hover:-translate-y-0.5 shadow-[0_10px_24px_-10px_rgba(226,72,154,0.9)]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
