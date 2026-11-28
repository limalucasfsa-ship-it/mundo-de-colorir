import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { scrollScrubScenes, scrollScrubTheme } from "@/scroll-scrub-scenes";

export const Route = createFileRoute("/")({ component: Index });

const drawings = [
  { src: "/assets/art/leao.svg", title: "Um leão simpático", note: "Personagens para inventar histórias" },
  { src: "/assets/art/jardim.svg", title: "Um jardim alegre", note: "Detalhes para explorar com as cores" },
  { src: "/assets/art/foguete.svg", title: "Uma viagem espacial", note: "Imaginação que vai longe" },
  { src: "/assets/art/gatinho.svg", title: "Um gatinho curioso", note: "Um desenho para cada momento" },
];

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <main className="mc-site">
      <header className="mc-nav">
        <a className="mc-brand" href="#inicio" aria-label="Mundo de Colorir, início"><span className="mc-brand-mark">✳</span><span>Mundo de Colorir</span></a>
        <nav aria-label="Navegação principal"><a href="#desenhos">Desenhos</a><a href="#como-funciona">Como funciona</a><a className="mc-nav-cta" href="#oferta">Ver o pacote <span>↗</span></a></nav>
      </header>
      <section id="inicio" className="mc-journey" aria-label="Apresentação">
        <ScrollScrub scenes={scrollScrubScenes} theme={scrollScrubTheme} />
        <div className="mc-hero-caption"><span>UM CONVITE PARA CRIAR</span><p>Abra espaço para a imaginação, uma página de cada vez.</p></div>
      </section>

      <section id="desenhos" className="mc-gallery section-wrap">
        <div className="mc-section-intro"><span className="mc-overline">UM UNIVERSO DE POSSIBILIDADES</span><h2>Qual vai ganhar cor primeiro?</h2><p>Conheça algumas ideias de desenhos que podem inspirar momentos divertidos à mesa.</p></div>
        <div className="mc-art-grid">{drawings.map((item, index) => <article className={`mc-art-card mc-art-card-${index + 1}`} key={item.src}><div className="mc-art-paper"><img src={item.src} alt={item.title} loading="lazy" /></div><div className="mc-art-meta"><h3>{item.title}</h3><p>{item.note}</p></div></article>)}</div>
        <p className="mc-gallery-note">Ilustrações demonstrativas criadas para apresentar a proposta visual.</p>
      </section>

      <section className="mc-benefits">
        <div className="mc-benefits-inner"><div><span className="mc-overline">MAIS DO QUE PREENCHER UMA FOLHA</span><h2>Um tempo para desacelerar e criar.</h2></div><ul><li><span>01</span><div><h3>Imaginação em movimento</h3><p>Cada desenho pode virar uma história diferente.</p></div></li><li><span>02</span><div><h3>Uma pausa das telas</h3><p>Uma opção simples para momentos longe dos dispositivos.</p></div></li><li><span>03</span><div><h3>Uma atividade para compartilhar</h3><p>Pinte junto, converse e aproveite o tempo em família.</p></div></li></ul></div>
      </section>

      <section id="como-funciona" className="mc-steps section-wrap"><div className="mc-section-intro"><span className="mc-overline">FÁCIL DE COMEÇAR</span><h2>Do arquivo à diversão.</h2><p>Sem complicação: prepare o material e deixe a criatividade fazer o resto.</p></div><div className="mc-step-line"><article><span>1</span><h3>Receba o PDF</h3><p>Tenha o arquivo digital disponível para acessar.</p></article><article><span>2</span><h3>Escolha e imprima</h3><p>Selecione uma página e imprima em casa.</p></article><article><span>3</span><h3>Solte as cores</h3><p>Separe lápis, giz ou canetinhas e comece.</p></article></div></section>

      <section id="oferta" className="mc-offer"><div className="mc-offer-art"><img src="/assets/art/leao.svg" alt="Ilustração de leão para colorir" /><img src="/assets/art/foguete.svg" alt="Ilustração de foguete para colorir" /></div><div className="mc-offer-copy"><span className="mc-overline">SEU PRÓXIMO MOMENTO CRIATIVO</span><h2>Vamos colorir juntos?</h2><p>O Mundo de Colorir é uma proposta de material digital para imprimir e aproveitar em casa, no ritmo da sua família.</p><div className="mc-offer-note"><strong>Compra ainda não configurada</strong><span>O link de checkout e os detalhes comerciais do pacote serão adicionados assim que forem fornecidos.</span></div><a className="mc-offer-cta" href="#perguntas">Ver dúvidas frequentes <span>↗</span></a></div></section>

      <section id="perguntas" className="mc-faq section-wrap"><div className="mc-section-intro"><span className="mc-overline">ANTES DE COMEÇAR</span><h2>Perguntas frequentes.</h2></div><div className="mc-faq-list">{[
        ["Como recebo o material?", "A proposta é um produto digital em PDF. As instruções exatas de entrega serão informadas na página assim que o checkout estiver configurado."],
        ["Preciso de uma impressora especial?", "Não. A ideia é imprimir em uma impressora comum, usando papel adequado à atividade e às tintas disponíveis."],
        ["Quais materiais usar para colorir?", "Lápis de cor, giz de cera ou canetinhas são opções. Escolha os materiais apropriados para a idade da criança e acompanhe a atividade."],
        ["Quantos desenhos vêm no pacote?", "A quantidade ainda precisa ser confirmada. Ela será informada aqui antes da abertura das compras."],
      ].map(([q, a], i) => <article className="mc-faq-item" key={q}><button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span><span className="mc-faq-toggle">{openFaq === i ? "−" : "+"}</span></button>{openFaq === i && <p>{a}</p>}</article>)}</div></section>
      <footer className="mc-footer"><a className="mc-brand" href="#inicio"><span className="mc-brand-mark">✳</span><span>Mundo de Colorir</span></a><p>Pequenos momentos. Grandes imaginações.</p><span>© {new Date().getFullYear()} Mundo de Colorir</span></footer>
    </main>
  );
}
