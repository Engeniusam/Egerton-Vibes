import { useState } from 'react';
import type { Destination } from '../data/nakuruData';

interface DestinationMediaProps {
  destination: Destination;
  className?: string;
  priority?: boolean;
}

function BespokeNakuruArtwork({ destination }: { destination: Destination }) {
  const variant = destination.artworkVariant || 'kariandusi';

  if (variant === 'sarova') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#005454] via-[#0D6E6E] to-[#1B7A5A] relative overflow-hidden flex items-end p-5">
        <svg viewBox="0 0 400 260" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <circle cx="320" cy="58" r="34" fill="#FDA635" opacity="0.85" />
          <path d="M0,185 Q90,155 180,178 T400,165 L400,260 L0,260 Z" fill="#0B3B3B" opacity="0.55" />
          <rect x="75" y="128" width="250" height="72" rx="6" fill="#F7FAF9" opacity="0.92" />
          <polygon points="62,130 200,78 338,130" fill="#743C1D" />
          <rect x="110" y="150" width="42" height="50" rx="2" fill="#005454" opacity="0.8" />
          <rect x="179" y="144" width="42" height="56" rx="2" fill="#E08E1B" opacity="0.9" />
          <rect x="248" y="150" width="42" height="50" rx="2" fill="#005454" opacity="0.8" />
          <path d="M28,165 Q52,120 75,165" stroke="#9DEDEC" strokeWidth="3" fill="none" opacity="0.7" />
          <path d="M325,168 Q352,115 380,168" stroke="#9DEDEC" strokeWidth="3" fill="none" opacity="0.7" />
        </svg>
        <span className="relative z-10 font-mono text-xs text-white/90 tracking-wide">
          Milimani Acacia Sanctuary · Nakuru
        </span>
      </div>
    );
  }

  if (variant === 'merica') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#181C1C] via-[#2D3131] to-[#005454] relative overflow-hidden flex items-end p-5">
        <svg viewBox="0 0 400 260" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <circle cx="78" cy="64" r="28" fill="#E08E1B" opacity="0.9" />
          <rect x="90" y="75" width="90" height="145" rx="4" fill="#3E4948" />
          <rect x="195" y="55" width="115" height="165" rx="4" fill="#4E5B5A" />
          <g fill="#FDA635" opacity="0.85">
            <rect x="108" y="95" width="16" height="14" rx="1" />
            <rect x="140" y="95" width="16" height="14" rx="1" />
            <rect x="108" y="122" width="16" height="14" rx="1" />
            <rect x="140" y="122" width="16" height="14" rx="1" />
            <rect x="215" y="78" width="20" height="16" rx="1" />
            <rect x="255" y="78" width="20" height="16" rx="1" />
            <rect x="215" y="108" width="20" height="16" rx="1" />
            <rect x="255" y="108" width="20" height="16" rx="1" />
            <rect x="215" y="138" width="20" height="16" rx="1" />
            <rect x="255" y="138" width="20" height="16" rx="1" />
          </g>
          <path d="M0,218 L400,218 L400,260 L0,260 Z" fill="#0B0F0F" opacity="0.7" />
        </svg>
        <span className="relative z-10 font-mono text-xs text-white/90 tracking-wide">
          Kenyatta Avenue Skyline · CBD
        </span>
      </div>
    );
  }

  if (variant === 'koffee') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#743C1D] via-[#915332] to-[#885200] relative overflow-hidden flex items-end p-5">
        <svg viewBox="0 0 400 260" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <circle cx="310" cy="70" r="54" fill="#FDA635" opacity="0.25" />
          <path d="M135,120 L255,120 L242,195 C240,208 228,215 215,215 L175,215 C162,215 150,208 148,195 Z" fill="#F7FAF9" />
          <path d="M255,134 C280,134 282,172 248,176" fill="none" stroke="#F7FAF9" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="195" cy="120" rx="60" ry="11" fill="#3B2100" />
          <path d="M168,94 Q162,76 172,62" fill="none" stroke="#FFD8C6" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
          <path d="M196,90 Q190,70 202,54" fill="none" stroke="#FFD8C6" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
          <path d="M224,94 Q218,76 228,62" fill="none" stroke="#FFD8C6" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
        </svg>
        <span className="relative z-10 font-mono text-xs text-white/95 tracking-wide">
          Kenyan AA Coffee &amp; Section 58 Grill
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#3E4948] via-[#743C1D] to-[#915332] relative overflow-hidden flex items-end p-5">
      <svg viewBox="0 0 400 260" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path d="M0,120 L95,70 L185,115 L290,55 L400,110 L400,260 L0,260 Z" fill="#532205" opacity="0.55" />
        <path d="M0,155 Q120,125 220,165 T400,145 L400,260 L0,260 Z" fill="#915332" opacity="0.75" />
        <path d="M40,210 Q140,185 250,212 T390,198" fill="none" stroke="#FFD8C6" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.7" />
        <polygon points="188,125 215,155 202,192 174,190 165,152" fill="#D7DBDA" opacity="0.9" />
        <polygon points="242,144 260,166 250,194 230,192 224,164" fill="#BEC9C8" opacity="0.85" />
      </svg>
      <span className="relative z-10 font-mono text-xs text-white/95 tracking-wide">
        Kariandusi Acheulian Gorge · 1M Years BP
      </span>
    </div>
  );
}

export function DestinationMedia({
  destination,
  className = '',
  priority = false,
}: DestinationMediaProps) {
  const [failed, setFailed] = useState(false);

  if (!destination.image || failed) {
    return (
      <div className={className}>
        <BespokeNakuruArtwork destination={destination} />
      </div>
    );
  }

  return (
    <img
      src={destination.image}
      alt={destination.name}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
