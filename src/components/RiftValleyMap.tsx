import { Compass, ExternalLink, LocateFixed, MapPin } from 'lucide-react';
import type { Destination } from '../data/nakuruData';

interface RiftValleyMapProps {
  destinations: Destination[];
  selectedId: string;
  onSelectPin: (id: string) => void;
  onOpenDetail: (id: string) => void;
}

const NEARBY_FEATURED_IDS = [
  'hyrax-hill',
  'lake-nakuru',
  'menengai-crater',
  'lord-egerton',
  'culture-lounge',
];

export function RiftValleyMap({
  destinations,
  selectedId,
  onSelectPin,
  onOpenDetail,
}: RiftValleyMapProps) {
  const selected =
    destinations.find((d) => d.id === selectedId) || destinations[0];

  const nearbyList = NEARBY_FEATURED_IDS.map((id) =>
    destinations.find((d) => d.id === id)
  ).filter((d): d is Destination => Boolean(d));

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${selected.lat},${selected.lng}`;

  return (
    <section aria-labelledby="map-heading" className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
        <div>
          <h2
            id="map-heading"
            className="font-display text-2xl md:text-3xl font-bold text-[#181C1C]"
          >
            Interactive Nakuru Map &amp; Nearby
          </h2>
          <p className="text-sm md:text-base text-[#3E4948] mt-1">
            Select any Rift Valley pin to inspect coordinates, distance from CBD, and visitor guide details.
          </p>
        </div>
        <span className="font-mono text-xs text-[#3E4948] tabular-nums">
          Nakuru Basin · 0.3031° S, 36.0800° E
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Topographic Map Canvas */}
        <div className="lg:col-span-7 relative min-h-[440px] rounded-xl bg-[#DAE5E4] border border-[#BEC9C8] overflow-hidden p-4 md:p-5 flex flex-col justify-between">
          <svg
            viewBox="0 0 700 420"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <rect width="700" height="420" fill="#DAE5E4" />
            {/* Rift Valley Escarpment contours */}
            <path
              d="M0,72 Q180,38 340,95 T700,60 L700,0 L0,0 Z"
              fill="#BEC9C8"
              opacity="0.5"
            />
            <path
              d="M0,342 Q210,300 420,355 T700,320 L700,420 L0,420 Z"
              fill="#BEC9C8"
              opacity="0.38"
            />
            {/* Grid Lines */}
            <g stroke="#005454" strokeWidth="0.5" opacity="0.12">
              <line x1="175" y1="0" x2="175" y2="420" />
              <line x1="350" y1="0" x2="350" y2="420" />
              <line x1="525" y1="0" x2="525" y2="420" />
              <line x1="0" y1="140" x2="700" y2="140" />
              <line x1="0" y1="280" x2="700" y2="280" />
            </g>
            {/* Lake Nakuru Basin */}
            <ellipse
              cx="315"
              cy="278"
              rx="102"
              ry="58"
              fill="#4C9D9D"
              opacity="0.48"
            />
            <ellipse
              cx="315"
              cy="278"
              rx="114"
              ry="68"
              fill="none"
              stroke="#005454"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.3"
            />
            {/* Lake Elementaita Basin */}
            <ellipse
              cx="560"
              cy="318"
              rx="70"
              ry="40"
              fill="#4C9D9D"
              opacity="0.42"
            />
            {/* Menengai Crater Caldera Ring */}
            <circle
              cx="322"
              cy="72"
              r="46"
              fill="none"
              stroke="#0D6E6E"
              strokeWidth="2"
              strokeDasharray="5 4"
              opacity="0.6"
            />
            {/* Nairobi-Nakuru Highway A104 */}
            <path
              d="M50,185 Q240,170 355,182 T670,248"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4.5"
              opacity="0.85"
            />
            <path
              d="M50,185 Q240,170 355,182 T670,248"
              fill="none"
              stroke="#E08E1B"
              strokeWidth="1.2"
              strokeDasharray="6 6"
              opacity="0.7"
            />
          </svg>

          {/* Map Header Row */}
          <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-mono text-[#181C1C]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 border border-[#BEC9C8]">
              <Compass className="w-3.5 h-3.5 text-[#005454]" aria-hidden="true" />
              Rift Valley Sector
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-white/95 border border-[#BEC9C8] text-[#005454] tabular-nums">
              {destinations.length} Landmarks
            </span>
          </div>

          {/* Interactive Pins Layer */}
          <div className="relative z-10 flex-1 my-4 min-h-[240px]">
            {destinations.map((dest) => {
              const isSelected = dest.id === selected.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => onSelectPin(dest.id)}
                  style={{
                    left: `${dest.mapPosition.left}%`,
                    top: `${dest.mapPosition.top}%`,
                  }}
                  aria-pressed={isSelected}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005454] ${
                    isSelected
                      ? 'bg-[#005454] text-white shadow-md scale-105 z-20'
                      : 'bg-white/95 text-[#181C1C] border border-[#BEC9C8] hover:border-[#005454] hover:text-[#005454] z-10'
                  }`}
                >
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{dest.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Map Inspector */}
          <div className="relative z-10 p-4 rounded-lg bg-white border border-[#BEC9C8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-xs text-[#005454]">
                {selected.category} · {selected.hours}
              </p>
              <h3 className="font-display text-base font-semibold text-[#181C1C] truncate mt-0.5">
                {selected.name}
              </h3>
              <p className="text-xs text-[#3E4948] mt-0.5 tabular-nums">
                {selected.distance} from CBD · {selected.coords}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[40px] px-3 py-2 rounded-lg border border-[#BEC9C8] text-[#181C1C] hover:bg-[#F1F4F3] text-xs font-semibold whitespace-nowrap transition-colors"
              >
                <span>Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onOpenDetail(selected.id)}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#005454] text-white hover:bg-[#0D6E6E] text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                View Guide
              </button>
            </div>
          </div>
        </div>

        {/* Nearby Attractions Rail */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-white border border-[#BEC9C8] flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#181C1C]">
              Nearby Attractions
            </h3>
            <span className="font-mono text-xs text-[#3E4948]">FROM CBD</span>
          </div>

          <div className="flex flex-col gap-2.5 flex-1">
            {nearbyList.map((item) => {
              const isSelected = item.id === selected.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPin(item.id)}
                  className={`w-full text-left flex items-center justify-between gap-3 p-3.5 rounded-lg border transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#DAE5E4]/60 border-[#005454]'
                      : 'bg-[#F1F4F3] border-[#E0E3E2] hover:bg-[#DAE5E4]/40'
                  }`}
                >
                  <div className="min-w-0">
                    <h4 className="font-display text-sm font-semibold text-[#181C1C] truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#3E4948] mt-0.5 tabular-nums">
                      {item.distance} · {item.category}
                    </p>
                  </div>
                  <LocateFixed
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#005454]' : 'text-[#6E7979]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
