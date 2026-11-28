"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_REDUCED = "(prefers-reduced-motion: reduce)";

function revealInBatches(items: HTMLElement[], start = "top 90%") {
  if (!items.length) return;
  gsap.set(items, { autoAlpha: 0, y: 40 });
  ScrollTrigger.batch(items, {
    start,
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.09,
        overwrite: true,
      }),
  });
}

/**
 * Animações de uma página inteira. Chame no componente cliente raiz da página,
 * passando a ref do elemento que envolve o conteúdo. Roda depois da hidratação.
 *  - [data-hero-item]: entrada em sequência no topo
 *  - [data-reveal]: fade + subida ao entrar na tela
 *  - [data-parallax="0.12"]: leve parallax na rolagem
 *  - [data-float]: flutuação suave contínua
 * Com "reduzir movimento" ativado no sistema, tudo aparece sem animação.
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const heroItems = q<HTMLElement>("[data-hero-item]");
        if (heroItems.length) {
          gsap.fromTo(
            heroItems,
            { autoAlpha: 0, y: 40 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.1,
            }
          );
        }

        revealInBatches(q<HTMLElement>("[data-reveal]"));

        q<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax) || 0.12;
          gsap.fromTo(
            el,
            { yPercent: -amount * 50 },
            {
              yPercent: amount * 50,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

        q<HTMLElement>("[data-float]").forEach((el, i) => {
          gsap.to(el, {
            y: -10,
            duration: 2.6 + i * 0.4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        });
      });

      mm.add(MOTION_REDUCED, () => {
        gsap.set(q("[data-hero-item], [data-reveal]"), { autoAlpha: 1, y: 0 });
      });

      document.documentElement.classList.add("motion-ready");

      // Recalcula as posições quando as imagens terminam de carregar.
      const refresh = () => ScrollTrigger.refresh();
      const pending = Array.from(root.querySelectorAll("img")).filter(
        (im) => !im.complete
      );
      pending.forEach((im) => im.addEventListener("load", refresh, { once: true }));

      return () => {
        pending.forEach((im) => im.removeEventListener("load", refresh));
        mm.revert();
      };
    },
    { scope }
  );
}

/**
 * Revela em lotes os elementos de `selector` dentro de `scope`. Roda de novo
 * quando `dependencies` muda (ex.: filtro do catálogo), animando a nova lista.
 */
export function useRevealBatch(
  scope: RefObject<HTMLElement | null>,
  selector: string,
  dependencies: unknown[] = []
) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => revealInBatches(q<HTMLElement>(selector), "top 95%"));
      mm.add(MOTION_REDUCED, () => {
        gsap.set(q(selector), { autoAlpha: 1, y: 0 });
      });
      return () => mm.revert();
    },
    { scope, dependencies, revertOnUpdate: true }
  );
}
