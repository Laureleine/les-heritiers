// La lanterne du cabaret du Chat Noir, 12, rue Victor-Massé (fermé depuis 1897).
import React from 'react';
import { Marker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import { useNoel } from './NoelContext';
import './noel.css';

const dessin = (allumee) => `
<svg viewBox="0 0 44 60" width="44" height="60" aria-hidden="true">
  ${allumee ? '<circle cx="22" cy="34" r="21" fill="#ffc34d" opacity="0.55"/>' : ''}
  <path d="M22 2V12M12 14H32L36 22H8Z" fill="#1a1410" stroke="#1a1410" stroke-width="2"/>
  <path d="M10 22H34L30 48H14Z" fill="${allumee ? '#ffd873' : '#6d6a66'}" stroke="#1a1410" stroke-width="2.5"/>
  <path d="M12 48H32L28 55H16Z" fill="#1a1410"/>
  <path d="M17 45C15 38 18 35 20 33C19 30 19 28 19 25L22 28L26 25C27 29 27 32 25 34C28 38 27 42 27 45Z" fill="#0b0806"/>
</svg>`;

export default function LanterneChatNoir() {
  const { actif, trouvees, trouver } = useNoel();
  if (!actif) return null;
  const allumee = trouvees.includes(9);
  const icone = L.divIcon({ className: 'noel-lanterne', html: dessin(allumee), iconSize: [44, 60], iconAnchor: [22, 58] });
  return (
    <Marker position={[48.880679, 2.339262]} icon={icone} title="Lanterne du Chat Noir" alt="Lanterne du Chat Noir" zIndexOffset={500} eventHandlers={{ click: () => trouver(9) }}>
      <Tooltip>{allumee ? 'Le Chat Noir veille à nouveau' : 'Une lanterne éteinte…'}</Tooltip>
    </Marker>
  );
}
