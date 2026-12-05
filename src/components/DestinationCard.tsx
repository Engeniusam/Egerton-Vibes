import { Bookmark, Lightbulb, Star } from 'lucide-react';
import type { Destination } from '../data/nakuruData';
import { DestinationMedia } from './DestinationMedia';

interface DestinationCardProps {
  destination: Destination;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenDetail: (id: string) => void;
}

export function DestinationCard({
  destination,
  isSaved,
  onToggleSave,
  onOpenDetail,
}: DestinationCardProps) {
  return (
    <article className="flex flex-col bg-white rounded-xl border border-[#BEC9C8] overflow-hidden hover:border-[#005454] transition-colors duration-150 h-full">
      <div className="relative aspect-[4/3] bg-[#DAE5E4] overflow-hidden">
        <DestinationMedia
          destination={destination}
          className="w-full h-full object-cover"
        />
        <button
          type="button"
          onClick={() => onToggleSave(destination.id)}
          aria-label={
            isSaved
              ? `Remove ${destination.name} from trip`
              : `Save ${destination.name} to trip`
          }
          aria-pressed={isSaved}
          className={`absolute top-3 right-3 w-11 h-11 rounded-lg border flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005454] ${
            isSaved
              ? 'bg-[#D9385A] text-white border-[#D9385A]'
              : 'bg-white/95 text-[#181C1C] border-[#BEC9C8] hover:bg-[#F1F4F3]'
          }`}
        >
          <Bookmark
            className="w-4 h-4"
            fill={isSaved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#005454]">
              {destination.category}
            </p>
            <h3 className="font-display text-lg font-semibold text-[#181C1C] leading-snug mt-0.5 text-balance">
              <button
                type="button"
                onClick={() => onOpenDetail(destination.id)}
                className="text-left hover:text-[#005454] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005454]"
              >
                {destination.name}
              </button>
            </h3>
            <p className="font-mono text-xs text-[#3E4948] mt-1 tabular-nums">
              {destination.hours} · {destination.distance}
            </p>
          </div>

          <div
            className="flex items-center gap-1 shrink-0 pt-0.5 text-sm font-semibold text-[#181C1C] tabular-nums"
            aria-label={`Rated ${destination.rating.toFixed(1)} out of 5`}
          >
            <Star className="w-4 h-4 text-[#E08E1B] fill-[#E08E1B]" aria-hidden="true" />
            <span>{destination.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="text-sm text-[#3E4948] leading-relaxed line-clamp-2">
          {destination.description}
        </p>

        <div className="mt-auto pt-3 border-t border-[#E6E9E8] flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 min-w-0">
            <Lightbulb className="w-4 h-4 text-[#005454] shrink-0" aria-hidden="true" />
            <p className="text-xs text-[#3E4948] truncate">{destination.tip}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDetail(destination.id)}
            className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#F1F4F3] text-[#005454] hover:bg-[#DAE5E4] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005454]"
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
}
