import { useState } from 'react';
import { Bookmark, Menu, X } from 'lucide-react';
import { trackEvent } from '../lib/telemetry';

export type NavPage =
  | 'explore'
  | 'attractions'
  | 'food-nightlife'
  | 'nature-wildlife'
  | 'events'
  | 'travel-guides';

interface HeaderProps {
  activePage: NavPage;
  savedCount: number;
  onNavigate: (page: NavPage) => void;
  onOpenTrip: () => void;
}

const NAV_ITEMS: Array<{ id: NavPage; label: string }> = [
  { id: 'explore', label: 'Explore' },
  { id: 'attractions', label: 'Attractions' },
  { id: 'food-nightlife', label: 'Food & Nightlife' },
  { id: 'nature-wildlife', label: 'Nature & Wildlife' },
  { id: 'events', label: 'Events' },
  { id: 'travel-guides', label: 'Travel Guides' },
];

export function Header({ activePage, savedCount, onNavigate, onOpenTrip }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: NavPage) => {
    trackEvent('nav_click', { page });
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#BEC9C8]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('explore')}
          className="font-display text-xl font-bold tracking-tight text-[#005454] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#005454] cursor-pointer"
        >
          Nak Vegas
        </button>

        {/* Zone 2: Clean single-line typography nav links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#005454] ${
                  isActive
                    ? 'text-[#005454] font-semibold'
                    : 'text-[#3E4948] hover:text-[#181C1C]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#005454]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              trackEvent('trip_drawer_open', { savedCount });
              onOpenTrip();
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#005454] text-white text-sm font-semibold hover:bg-[#0D6E6E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005454]"
          >
            <Bookmark className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Trip ({savedCount})</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#F1F4F3] text-[#181C1C] border border-[#BEC9C8] hover:bg-[#DAE5E4] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#BEC9C8] bg-white px-4 py-3">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold text-center whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#005454] text-white'
                      : 'bg-[#F1F4F3] text-[#181C1C] hover:bg-[#DAE5E4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
