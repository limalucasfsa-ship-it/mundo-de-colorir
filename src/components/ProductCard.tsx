import React from "react";
import Link from "next/link";
import { FileText, Eye } from "lucide-react";
import type { ProductWithCategory } from "@/types/store";
import { calculateDiscountPercent, formatBRL } from "@/lib/format";
import { BuyButton } from "./BuyButton";

interface ProductCardProps {
  product: ProductWithCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  const discountPercent = calculateDiscountPercent(
    product.priceCents,
    product.originalPriceCents
  );

  return (
    <article
      data-card
      className="group bg-white rounded-3xl border border-[#EDE4D6] overflow-hidden flex flex-col transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 paper-frame-shadow hover:paper-frame-shadow-hover"
    >
      <Link
        href={`/produto/${product.slug}`}
        className="relative block bg-[#FFF4DE]/60 p-3.5 pb-2.5"
      >
        <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-white border border-[#EDE4D6]/80">
          <img
            src={product.coverImage}
            alt={product.title}
            width={600}
            height={800}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />

          <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
            {product.isBundle && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#8B5CF6] text-white text-[11px] font-bold shadow-xs">
                Pacote completo
              </span>
            )}
            {discountPercent && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F26B5B] text-white text-[11px] font-bold">
                -{discountPercent}%
              </span>
            )}
          </div>

          <div className="absolute inset-x-3 bottom-3 flex justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-[#1C1917] text-xs font-semibold shadow-md border border-[#EDE4D6]">
              <Eye className="w-3.5 h-3.5 text-[#3B82F6]" />
              Ver detalhes
            </span>
          </div>
        </div>
      </Link>

      <div className="p-5 pt-3 flex-1 flex flex-col">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] mb-1.5">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: product.categoryAccent }}
          />
          {product.categoryName}
        </span>

        <Link
          href={`/produto/${product.slug}`}
          className="font-display font-bold text-lg text-[#1C1917] leading-snug group-hover:text-[#F26B5B] transition-colors line-clamp-2"
        >
          {product.title}
        </Link>

        <p className="text-xs text-[#57534E] mt-1.5 line-clamp-2 leading-relaxed">
          {product.subtitle}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 mt-3.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFBF5] border border-[#EDE4D6] text-[11px] font-semibold text-[#1C1917]">
            <FileText className="w-3 h-3 text-[#3B82F6]" />
            {product.pageCount} páginas
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[#FFFBF5] border border-[#EDE4D6] text-[11px] font-semibold text-[#57534E]">
            {product.ageRecommendation}
          </span>
        </div>

        <div className="mt-auto pt-4 border-t border-[#EDE4D6]/70 flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            {product.originalPriceCents && (
              <span className="block text-xs text-[#57534E] line-through leading-none mb-1">
                {formatBRL(product.originalPriceCents)}
              </span>
            )}
            <span className="font-display font-bold text-xl text-[#1C1917] leading-none">
              {formatBRL(product.priceCents)}
            </span>
          </div>

          <BuyButton
            caktoUrl={product.caktoUrl}
            label="Comprar"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all shrink-0 bg-[#22A559] hover:bg-[#1C9450] text-white shadow-xs"
          />
        </div>
      </div>
    </article>
  );
}
