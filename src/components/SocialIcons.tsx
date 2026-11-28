import React from "react";
import { store } from "@/data/catalog";

/** Ícone oficial do Instagram (glifo branco sobre o degradê da marca). */
export function InstagramIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <radialGradient id="ig-grad" cx="0.28" cy="1.05" r="1.25">
          <stop offset="0" stopColor="#FFDD55" />
          <stop offset="0.1" stopColor="#FFDD55" />
          <stop offset="0.5" stopColor="#FF543E" />
          <stop offset="1" stopColor="#C837AB" />
        </radialGradient>
        <radialGradient id="ig-grad-top" cx="-0.15" cy="0.05" r="0.7">
          <stop offset="0" stopColor="#3771C8" />
          <stop offset="0.13" stopColor="#3771C8" />
          <stop offset="1" stopColor="#6600FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#ig-grad)" />
      <rect width="48" height="48" rx="12" fill="url(#ig-grad-top)" />
      <rect
        x="11"
        y="11"
        width="26"
        height="26"
        rx="7.5"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
      />
      <circle cx="24" cy="24" r="6.2" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="31.3" cy="16.7" r="1.9" fill="#fff" />
    </svg>
  );
}

const TIKTOK_NOTE =
  "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z";

/** Ícone oficial do TikTok (nota com sombras ciano e vermelha sobre preto). */
export function TikTokIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#010101" />
      <g transform="translate(12.4 11.6)">
        <path d={TIKTOK_NOTE} fill="#25F4EE" transform="translate(-0.7 -0.7)" />
        <path d={TIKTOK_NOTE} fill="#FE2C55" transform="translate(0.7 0.7)" />
        <path d={TIKTOK_NOTE} fill="#FFFFFF" />
      </g>
    </svg>
  );
}

interface SocialLinksProps {
  size?: number;
  className?: string;
}

/** Ícones do Instagram e do TikTok. Viram link quando a URL é preenchida em catalog.ts. */
export function SocialLinks({ size = 36, className = "" }: SocialLinksProps) {
  const items = [
    { name: "Instagram", url: store.instagramUrl, Icon: InstagramIcon },
    { name: "TikTok", url: store.tiktokUrl, Icon: TikTokIcon },
  ];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {items.map(({ name, url, Icon }) =>
        url ? (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${store.name} no ${name}`}
            className="rounded-xl transition-transform hover:-translate-y-0.5 hover:scale-105"
          >
            <Icon size={size} />
          </a>
        ) : (
          <span key={name} role="img" aria-label={name} className="rounded-xl">
            <Icon size={size} />
          </span>
        )
      )}
    </div>
  );
}
