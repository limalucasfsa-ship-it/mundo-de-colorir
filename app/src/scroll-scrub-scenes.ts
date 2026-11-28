import type { ScrollScrubScene, ScrollScrubTheme } from "@/components/scroll-scrub/scroll-scrub";

export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#F4CB67",
  background: "#263B3A",
  ink: "#FFF9F0",
  muted: "#E2E9E4",
};

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    body: "Uma atividade simples para transformar um tempinho livre em uma experiência criativa em família.",
    clip: "/assets/world/scene-01.mp4",
    id: "mesa-criativa",
    kicker: "Mundo de Colorir",
    label: "Imaginar",
    mobileClip: "/assets/world/scene-01-mobile.mp4",
    mobilePoster: "/assets/world/scene-01-mobile-poster.png",
    poster: "/assets/world/scene-01-poster.png",
    tags: ["Baixe", "Imprima", "Pinte"],
    title: "Menos telas, mais imaginação.",
    scroll: 4.2,
    objectPosition: "center center",
    mobileObjectPosition: "center center",
  },
];
