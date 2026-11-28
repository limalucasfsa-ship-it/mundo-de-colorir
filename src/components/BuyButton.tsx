import React from "react";
import { ArrowUpRight, Clock } from "lucide-react";

interface BuyButtonProps {
  caktoUrl: string;
  label?: string;
  className?: string;
  /** Mostra o ícone de seta. */
  icon?: boolean;
}

const isDev = process.env.NODE_ENV !== "production";

/**
 * Botão de compra que leva ao checkout da Cakto.
 * Sem link configurado: mostra "Em breve" (e um aviso em desenvolvimento).
 */
export function BuyButton({
  caktoUrl,
  label = "Comprar agora",
  className = "",
  icon = true,
}: BuyButtonProps) {
  const url = caktoUrl.trim();

  if (!url) {
    return (
      <span
        className={`${className} cursor-not-allowed opacity-60`}
        aria-disabled="true"
        title={
          isDev
            ? "Configure o caktoUrl deste produto em src/data/catalog.ts"
            : "Este produto estará disponível em breve"
        }
      >
        <Clock className="w-4 h-4 shrink-0" />
        {isDev ? "Link Cakto pendente" : "Em breve"}
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {label}
      {icon && <ArrowUpRight className="w-4 h-4 shrink-0" />}
    </a>
  );
}
