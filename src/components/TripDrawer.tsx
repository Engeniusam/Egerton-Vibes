import { useState } from 'react';
import { Check, Copy, MapPin, Trash2, X } from 'lucide-react';
import type { Destination, Itinerary } from '../data/nakuruData';

interface TripDrawerProps {
  open: boolean;
  savedDestinations: Destination[];
  itineraries: Itinerary[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onOpenDetail: (id: string) => void;
  onLoadItinerary: (stopIds: string[]) => void;
  onClearAll: () => void;
}

export function TripDrawer({
  open,
  savedDestinations,
  itineraries,
  onClose,
  onRemove,
  onOpenDetail,
  onLoadItinerary,
  onClearAll,
}: TripDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopySummary = async () => {
    const lines = [
      'My Nak Vegas (Nakuru, Kenya) Itinerary:',
      ...savedDestinations.map(
        (d, idx) => `${idx + 1}. ${d.name} (${d.hours} · ${d.distance} from CBD)`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trip-drawer-title"
    >
      <div className="w-full max-w-md bg-white h-full border-l border-[#BEC9C8] flex flex-col">
        <div className="p-5 border-b border-[#E6E9E8] flex items-center justify-between gap-3">
          <div>
            <h2
              id="trip-drawer-title"
              className="font-display text-xl font-bold text-[#181C1C]"
            >
              My Nakuru Trip
            </h2>
            <p className="text-xs text-[#3E4948] mt-0.5 tabular-nums">
              {savedDestinations.length}{' '}
              {savedDestinations.length === 1 ? 'stop saved' : 'stops saved'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trip planner"
            className="w-11 h-11 rounded-lg bg-[#F1F4F3] text-[#181C1C] hover:bg-[#DAE5E4] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-6">
          {savedDestinations.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#F1F4F3] border border-[#DAE5E4] text-center flex flex-col items-center gap-3">
              <MapPin className="w-7 h-7 text-[#005454]" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-[#181C1C]">
                Your itinerary is empty
              </h3>
              <p className="text-sm text-[#3E4948]">
                Bookmark destinations across Nakuru or load one of our curated routes below.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {savedDestinations.map((dest, idx) => (
                <div
                  key={dest.id}
                  className="p-3.5 rounded-lg bg-[#F7FAF9] border border-[#BEC9C8] flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDetail(dest.id);
                    }}
                    className="text-left min-w-0 flex-1 cursor-pointer"
                  >
                    <p className="font-mono text-xs text-[#005454] tabular-nums">
                      0{idx + 1}. {dest.category}
                    </p>
                    <h4 className="font-display text-sm font-semibold text-[#181C1C] truncate mt-0.5">
                      {dest.name}
                    </h4>
                    <p className="font-mono text-xs text-[#3E4948] mt-0.5 tabular-nums">
                      {dest.hours} · {dest.distance}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(dest.id)}
                    aria-label={`Remove ${dest.name}`}
                    className="w-10 h-10 rounded-lg text-[#3E4948] hover:text-[#D9385A] hover:bg-[#F1F4F3] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-[#E6E9E8] pt-5 flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold text-[#181C1C]">
              Quick-Load Curated Routes
            </h3>
            {itineraries.map((route) => (
              <button
                key={route.id}
                type="button"
                onClick={() => onLoadItinerary(route.stopIds)}
                className="text-left p-3.5 rounded-lg bg-[#F1F4F3] border border-[#DAE5E4] hover:border-[#005454] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-[#181C1C]">
                    {route.title}
                  </span>
                  <span className="font-mono text-xs text-[#005454] tabular-nums">
                    {route.stopIds.length} stops
                  </span>
                </div>
                <p className="text-xs text-[#3E4948] mt-1">{route.estimatedCost}</p>
              </button>
            ))}
          </div>
        </div>

        {savedDestinations.length > 0 && (
          <div className="p-4 border-t border-[#E6E9E8] bg-[#F7FAF9] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClearAll}
              className="min-h-[42px] px-4 py-2 rounded-lg border border-[#BEC9C8] text-sm font-semibold text-[#3E4948] hover:bg-white transition-colors cursor-pointer"
            >
              Clear All
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#005454] text-white hover:bg-[#0D6E6E] text-sm font-semibold transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Copied Itinerary</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
