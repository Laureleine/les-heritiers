// Pièces communes aux scènes du théâtre d'ombres.
import React, { useEffect, useState } from 'react';
import { repartirTexte } from '../reglesNoel';

const REQUETE_PORTRAIT = '(orientation: portrait)';

// Deux mises en page : écran large (1600×900) ou téléphone (900×1600)
export function useFormat() {
  const [portrait, setPortrait] = useState(() => Boolean(window.matchMedia?.(REQUETE_PORTRAIT)?.matches));
  useEffect(() => {
    const requete = window.matchMedia?.(REQUETE_PORTRAIT);
    const suivre = () => setPortrait(requete.matches);
    requete?.addEventListener?.('change', suivre);
    return () => requete?.removeEventListener?.('change', suivre);
  }, []);
  return portrait ? 'portrait' : 'paysage';
}

export const place = ([x, y, k = 1]) => `translate(${x} ${y}) scale(${k})`;

export function Theatre({ format, children }) {
  return (
    <svg className="noel-theatre" viewBox={format === 'portrait' ? '0 0 900 1600' : '0 0 1600 900'} preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  );
}

// Un plan de papier découpé, qui glisse un peu avec la souris
export const Plan = ({ profondeur, className = '', children }) => (
  <g className={`noel-plan ${className}`} style={{ '--prof': profondeur }}>{children}</g>
);

// Zone touchable d'un dessin, au doigt comme au clavier
export function Geste({ nom, onGeste, className = '', children, ...props }) {
  const surTouche = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    onGeste();
  };
  return (
    <g role="button" tabIndex={0} aria-label={nom} className={`noel-geste ${className}`} onClick={onGeste} onKeyDown={surTouche} {...props}>
      {children}
    </g>
  );
}

// Texte réduit et replié pour tenir en entier dans la largeur
export function TexteAjuste({ texte, largeur, taille, lignesMax = 2, y = 0, ...props }) {
  const { lignes, taille: reelle } = repartirTexte((t, k) => t.length * k * 0.52, texte, largeur, taille, lignesMax);
  const corps = lignes.length > 1 ? Math.min(reelle, (taille * 1.15) / lignes.length) : reelle;
  return (
    <text textAnchor="middle" fontSize={corps} {...props}>
      {lignes.map((ligne, i) => <tspan key={ligne} x="0" y={y + (i - (lignes.length - 1) / 2) * corps * 0.95 - (lignes.length > 1 ? (taille - corps) * 0.3 : 0)}>{ligne}</tspan>)}
    </text>
  );
}

export function Flamme({ taille = 1, retard = 0 }) {
  return (
    <g transform={`scale(${taille})`}>
      <circle r="30" cy="-14" fill="url(#noel-lueur)" className="noel-lueur" style={{ animationDelay: `${retard}s` }} />
      <g className="noel-flamme" style={{ animationDelay: `${retard}s` }}>
        <path d="M0 0C-8 -5 -7 -14 0 -27C7 -14 8 -5 0 0Z" fill="#ffb43a" />
        <path d="M0 -1C-4 -4 -4 -9 0 -17C4 -9 4 -4 0 -1Z" fill="#fff3c4" />
      </g>
    </g>
  );
}

export const Definitions = () => (
  <defs>
    <radialGradient id="noel-lueur"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.85" /><stop offset="1" stopColor="#ff9d2e" stopOpacity="0" /></radialGradient>
    <radialGradient id="noel-ombre" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.75" /></radialGradient>
    <linearGradient id="noel-or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6dc8e" /><stop offset="0.5" stopColor="#ac882e" /><stop offset="1" stopColor="#f0cd72" /></linearGradient>
    <linearGradient id="noel-papier" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe3a3" /><stop offset="1" stopColor="#e39a45" /></linearGradient>
  </defs>
);

// Portrait du joueur dans la scène ; silhouette si l'image manque ou se charge mal
export function PortraitHeros({ src, l, h, id, ovale = false }) {
  const [cassee, setCassee] = useState(null);
  const forme = ovale ? <ellipse rx={l / 2} ry={h / 2} /> : <rect x={-l / 2} y={-h / 2} width={l} height={h} />;
  return (
    <g>
      <clipPath id={id}>{forme}</clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-l / 2} y={-h / 2} width={l} height={h} fill="url(#noel-papier)" />
        {src && cassee !== src ? (
          <image href={src} x={-l / 2} y={-h / 2} width={l} height={h} preserveAspectRatio="xMidYMin slice" onError={() => setCassee(src)} />
        ) : (
          <g data-testid="silhouette" transform={`translate(0 ${h * 0.5}) scale(${h / 260})`} fill="#1b0f08">
            {/* Haut-de-forme, visage de profil, col et épaules */}
            <path d="M-120 0C-112 -52 -70 -66 -34 -74C-30 -84 -30 -92 -33 -100C-46 -112 -50 -130 -46 -150L44 -150C46 -138 47 -128 46 -121L56 -106C58 -102 55 -100 49 -99C51 -92 49 -88 45 -87C46 -78 40 -73 26 -76C26 -70 30 -66 36 -64C74 -58 112 -46 120 0Z" />
            <path d="M-66 -148C-30 -160 34 -160 66 -148C68 -142 60 -140 44 -142L-44 -142C-60 -140 -68 -142 -66 -148Z" />
            <path d="M-42 -146L-38 -232C-12 -238 16 -238 40 -232L42 -146Z" />
          </g>
        )}
      </g>
    </g>
  );
}

// Neige en HTML, plus légère que dans le dessin
export function Neige({ nombre = 45 }) {
  const [flocons] = useState(() => Array.from({ length: nombre }, () => {
    const t = 2 + Math.random() * 6;
    return { left: `${Math.random() * 100}%`, width: t, height: t, opacity: 0.35 + Math.random() * 0.6, animationDuration: `${7 + Math.random() * 11}s`, animationDelay: `${-Math.random() * 18}s`, '--derive': `${Math.random() * 120 - 60}px` };
  }));
  return <div className="noel-neige" aria-hidden="true">{flocons.map((style, i) => <span key={i} style={style} />)}</div>;
}
