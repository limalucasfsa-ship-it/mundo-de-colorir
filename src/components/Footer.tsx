import React from "react";
import Link from "next/link";
import { ShieldCheck, Printer, Download, Mail } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SocialLinks } from "./SocialIcons";
import { categories, store } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="bg-[#2E1F6B] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <BrandLogo size="md" showTagline inverted />
            <p className="text-sm text-white/75 leading-relaxed">{store.description}</p>
            <div className="pt-1">
              <p className="text-sm font-semibold text-white mb-2.5">
                Siga a gente
              </p>
              <SocialLinks size={40} />
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-base mb-4">Coleções</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {categories
                .filter((cat) => cat.slug !== "pacotes")
                .map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/?categoria=${cat.slug}#catalogo`}
                      className="hover:text-white transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  href="/#pacote"
                  className="font-semibold text-white hover:text-[#F4CB67] transition-colors"
                >
                  Pacote completo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-base mb-4">Ajuda</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/#como-funciona" className="hover:text-white transition-colors">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link href="/#duvidas" className="hover:text-white transition-colors">
                  Perguntas frequentes
                </Link>
              </li>
              {store.supportEmail && (
                <li>
                  <a
                    href={`mailto:${store.supportEmail}`}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {store.supportEmail}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-bold text-base">Compra segura</h3>
            <div className="bg-white/8 rounded-2xl p-4 border border-white/15 space-y-3 text-xs text-white/80 leading-relaxed">
              <p className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#6EE7B7] shrink-0" />
                Pagamento processado no checkout seguro da Cakto.
              </p>
              <p className="flex items-start gap-2.5">
                <Download className="w-5 h-5 text-[#F4CB67] shrink-0" />
                Acesso aos PDFs enviado por e-mail após a aprovação.
              </p>
              <p className="flex items-start gap-2.5">
                <Printer className="w-5 h-5 text-[#B7A4D8] shrink-0" />
                Imprima em casa, em folha A4, quantas vezes quiser.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {store.name}. Todos os direitos reservados.
          </p>
          <p>Feito com carinho para famílias e educadores.</p>
        </div>
      </div>
    </footer>
  );
}
