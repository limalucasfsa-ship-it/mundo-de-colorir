import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F26B5B]/10 text-[#F26B5B] text-xs font-bold">
        Página 404
      </span>
      <h1 className="font-display text-4xl font-bold text-[#1C1917]">
        Ops! Esse desenho saiu da folha
      </h1>
      <p className="text-sm text-[#57534E] max-w-md mx-auto">
        Não encontramos o endereço que você tentou acessar. Volte para o início e
        escolha um tema para colorir.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F26B5B] hover:bg-[#E2574A] text-white font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para o início
        </Link>
      </div>
    </div>
  );
}
