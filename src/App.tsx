import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  Compass,
  Flame,
  Hotel,
  Landmark,
  MapPin,
  Mountain,
  PawPrint,
  Search,
  Utensils,
} from 'lucide-react';
import {
  CATEGORIES,
  DESTINATIONS,
  ITINERARIES,
  NAKURU_EVENTS,
  TRAVEL_GUIDES,
  type Destination,
  type DestinationCategory,
  type VisitorReview,
} from './data/nakuruData';
import { Header, type NavPage } from './components/Header';
import { DestinationCard } from './components/DestinationCard';
import { DestinationMedia } from './components/DestinationMedia';
import { RiftValleyMap } from './components/RiftValleyMap';
import { DestinationDetail } from './components/DestinationDetail';
import { TripDrawer } from './components/TripDrawer';
import { initFaroTelemetry, trackEvent, trackPageView } from './lib/telemetry';

const SAVED_STORAGE_KEY = 'nak_vegas_saved_ids';
const REVIEWS_STORAGE_KEY = 'nak_vegas_user_reviews';

function CategoryIcon({ category }: { category: 'all' | DestinationCategory }) {
  switch (category) {
    case 'Wildlife & Parks':
      return <PawPrint className="w-4 h-4" aria-hidden="true" />;
    case 'Nature & Outdoor':
      return <Mountain className="w-4 h-4" aria-hidden="true" />;
    case 'Museums & Heritage':
      return <Landmark className="w-4 h-4" aria-hidden="true" />;
    case 'Food & Nightlife':
      return <Utensils className="w-4 h-4" aria-hidden="true" />;
    case 'Hotels & Stays':
      return <Hotel className="w-4 h-4" aria-hidden="true" />;
    default:
      return <Compass className="w-4 h-4" aria-hidden="true" />;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<NavPage>('explore');
  const [selectedDetailId, setSelectedDetailId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | DestinationCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'rating' | 'distance'>('featured');
  const [selectedMapId, setSelectedMapId] = useState<string>('lake-nakuru');
  const [tripOpen, setTripOpen] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [userReviews, setUserReviews] = useState<Record<string, VisitorReview[]>>(() => {
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    initFaroTelemetry();
    trackPageView('explore');
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(userReviews));
    } catch {
      // Ignore storage quota issues
    }
  }, [userReviews]);

  const navigateToPage = (page: NavPage) => {
    setSelectedDetailId(null);
    setActivePage(page);
    if (page === 'food-nightlife') {
      setActiveCategory('Food & Nightlife');
    } else if (page === 'nature-wildlife') {
      setActiveCategory('all');
    } else {
      setActiveCategory('all');
    }
    trackPageView(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDestinationDetail = (id: string) => {
    setSelectedDetailId(id);
    trackPageView('destination_detail', { destinationId: id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      trackEvent('trip_item_toggled', { destinationId: id, saved: !exists });
      return next;
    });
  };

  const loadItinerary = (stopIds: string[]) => {
    setSavedIds((prev) => Array.from(new Set([...prev, ...stopIds])));
    trackEvent('itinerary_loaded', { stops: stopIds.length });
    setTripOpen(true);
  };

  const handleAddReview = (
    destId: string,
    review: Omit<VisitorReview, 'id' | 'date'>
  ) => {
    const newReview: VisitorReview = {
      ...review,
      id: `user-${Date.now()}`,
      date: 'December 2026',
    };
    setUserReviews((prev) => ({
      ...prev,
      [destId]: [newReview, ...(prev[destId] || [])],
    }));
    trackEvent('review_submitted', { destinationId: destId, rating: review.rating });
  };

  const trendingDestinations = useMemo(
    () =>
      DESTINATIONS.filter((d) => typeof d.trendingRank === 'number').sort(
        (a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99)
      ),
    []
  );

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = DESTINATIONS.filter((dest) => {
      let matchesSection = true;
      if (activePage === 'food-nightlife') {
        matchesSection =
          dest.category === 'Food & Nightlife' || dest.category === 'Hotels & Stays';
      } else if (activePage === 'nature-wildlife') {
        matchesSection =
          dest.category === 'Wildlife & Parks' || dest.category === 'Nature & Outdoor';
      }

      const matchesCategory =
        activeCategory === 'all' || dest.category === activeCategory;
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.description.toLowerCase().includes(q) ||
        dest.category.toLowerCase().includes(q) ||
        dest.tip.toLowerCase().includes(q);

      return matchesSection && matchesCategory && matchesQuery;
    });

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'distance') {
      return [...list].sort((a, b) => a.distanceKm - b.distanceKm);
    }
    return list;
  }, [activePage, activeCategory, searchQuery, sortBy]);

  const savedDestinations = useMemo(
    () =>
      savedIds
        .map((id) => DESTINATIONS.find((d) => d.id === id))
        .filter((d): d is Destination => Boolean(d)),
    [savedIds]
  );

  const activeDetailDestination = useMemo(
    () =>
      selectedDetailId
        ? DESTINATIONS.find((d) => d.id === selectedDetailId) || null
        : null,
    [selectedDetailId]
  );

  const relatedForDetail = useMemo(() => {
    if (!activeDetailDestination) return [];
    return DESTINATIONS.filter((d) => d.id !== activeDetailDestination.id)
      .sort(
        (a, b) =>
          (a.category === activeDetailDestination.category ? -1 : 1) -
          (b.category === activeDetailDestination.category ? -1 : 1)
      )
      .slice(0, 3);
  }, [activeDetailDestination]);

  const heroDestination = DESTINATIONS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF9] text-[#181C1C]">
      <Header
        activePage={activePage}
        savedCount={savedIds.length}
        onNavigate={navigateToPage}
        onOpenTrip={() => setTripOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 md:py-10 flex flex-col gap-12">
        <AnimatePresence mode="wait">
          {activeDetailDestination ? (
            <motion.div
              key={`detail-${activeDetailDestination.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
            >
              <DestinationDetail
                destination={activeDetailDestination}
                relatedDestinations={relatedForDetail}
                userReviews={userReviews[activeDetailDestination.id] || []}
                isSaved={savedIds.includes(activeDetailDestination.id)}
                savedIds={savedIds}
                onBack={() => setSelectedDetailId(null)}
                onToggleSave={toggleSave}
                onOpenDetail={openDestinationDetail}
                onAddReview={handleAddReview}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`page-${activePage}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="flex flex-col gap-12"
            >
              {/* Explore Hero Banner */}
              {activePage === 'explore' && (
                <section
                  aria-labelledby="hero-title"
                  className="relative rounded-2xl overflow-hidden border border-[#BEC9C8] bg-[#181C1C]"
                >
                  <DestinationMedia
                    destination={heroDestination}
                    priority
                    className="w-full h-[380px] md:h-[440px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15 flex flex-col justify-end p-6 md:p-10 gap-5">
                    <div className="max-w-2xl flex flex-col gap-2.5">
                      <p className="inline-flex items-center gap-2 text-xs font-mono text-[#FDA635] tracking-wide">
                        <Flame className="w-4 h-4" aria-hidden="true" />
                        <span>Rift Valley · Wildlife · Nightlife · Nakuru, Kenya</span>
                      </p>
                      <h1
                        id="hero-title"
                        className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight text-balance"
                      >
                        Discover Nak Vegas &amp; the Great Rift Valley
                      </h1>
                      <p className="text-sm md:text-base text-white/90 max-w-prose leading-relaxed">
                        Your local-savvy guide to Lake Nakuru’s flamingo shores, Menengai’s volcanic crater, Lord Egerton Castle, nyama choma joints, and vibrant town nights.
                      </p>
                    </div>

                    <form
                      role="search"
                      onSubmit={(e) => {
                        e.preventDefault();
                        trackEvent('search_submitted', { query: searchQuery });
                        document
                          .getElementById('destinations-directory')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="flex items-center w-full max-w-2xl bg-white rounded-xl border border-[#BEC9C8] px-3.5 py-1.5 gap-2.5 shadow-lg focus-within:border-[#005454]"
                    >
                      <Search className="w-5 h-5 text-[#3E4948] shrink-0" aria-hidden="true" />
                      <input
                        type="search"
                        aria-label="Search Nakuru destinations"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search Lake Nakuru, Menengai Crater, Lord Egerton Castle..."
                        className="flex-1 bg-transparent text-sm md:text-base text-[#181C1C] placeholder:text-[#6E7979] py-2 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="min-h-[40px] px-4 py-2 rounded-lg bg-[#005454] text-white hover:bg-[#0D6E6E] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                      >
                        Search
                      </button>
                    </form>
                  </div>
                </section>
              )}

              {/* Sub-Page Header Banners */}
              {activePage !== 'explore' && (
                <section className="bg-white rounded-2xl border border-[#BEC9C8] p-6 md:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="font-mono text-xs text-[#005454]">
                      Nakuru County Directory · Kenya
                    </p>
                    <h1 className="font-display text-3xl md:text-4xl font-bold text-[#181C1C] mt-1 text-balance">
                      {activePage === 'attractions' && 'All Nakuru Attractions'}
                      {activePage === 'food-nightlife' && 'Food, Nyama Choma & Nak Vegas Nightlife'}
                      {activePage === 'nature-wildlife' && 'Nature, Volcanoes & Wildlife Sanctuaries'}
                      {activePage === 'events' && 'Rift Valley Events & Seasonal Highlights'}
                      {activePage === 'travel-guides' && 'Practical Nakuru Travel Guides'}
                    </h1>
                    <p className="text-sm md:text-base text-[#3E4948] mt-2 leading-relaxed">
                      {activePage === 'attractions' &&
                        'Filter landmarks by interest, sort by visitor rating or distance from CBD, and save stops to your trip.'}
                      {activePage === 'food-nightlife' &&
                        'From Kenyatta Avenue single-origin Kenyan coffee to Section 58 rooftop nyama choma and live Afro-fusion nights.'}
                      {activePage === 'nature-wildlife' &&
                        'Explore rhino sanctuaries, pink flamingo lakes, volcanic caldera trails, and hidden waterfalls around Nakuru.'}
                      {activePage === 'events' &&
                        'Plan your visit around safari rally stages, flamingo peaks, agricultural fairs, and weekend rooftop sessions.'}
                      {activePage === 'travel-guides' &&
                        'Everything you need for smooth road trips from Nairobi, KWS digital ticketing, and seasonal packing.'}
                    </p>
                  </div>

                  {activePage !== 'events' && activePage !== 'travel-guides' && (
                    <div className="w-full md:w-80 flex items-center bg-[#F7FAF9] rounded-xl border border-[#BEC9C8] px-3 py-1.5 gap-2 focus-within:border-[#005454]">
                      <Search className="w-4 h-4 text-[#3E4948] shrink-0" aria-hidden="true" />
                      <input
                        type="search"
                        aria-label="Filter destinations"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter places..."
                        className="flex-1 bg-transparent text-sm text-[#181C1C] py-1.5 focus:outline-none"
                      />
                    </div>
                  )}
                </section>
              )}

              {/* Events Page */}
              {activePage === 'events' && (
                <section aria-label="Nakuru Events" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {NAKURU_EVENTS.map((ev) => (
                    <article
                      key={ev.id}
                      className="bg-white rounded-xl border border-[#BEC9C8] p-6 flex flex-col justify-between gap-4"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#005454]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            {ev.season}
                          </span>
                          <span className="text-[#3E4948]">{ev.category}</span>
                        </div>
                        <h2 className="font-display text-xl font-bold text-[#181C1C]">
                          {ev.title}
                        </h2>
                        <p className="text-sm text-[#3E4948] leading-relaxed">
                          {ev.summary}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#E6E9E8] flex flex-col gap-1 text-xs text-[#3E4948]">
                        <p className="font-semibold text-[#181C1C] inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#005454]" aria-hidden="true" />
                          {ev.location}
                        </p>
                        <p>{ev.entryNote}</p>
                      </div>
                    </article>
                  ))}
                </section>
              )}

              {/* Travel Guides Page */}
              {activePage === 'travel-guides' && (
                <section aria-label="Nakuru Travel Guides" className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TRAVEL_GUIDES.map((guide) => (
                    <article
                      key={guide.id}
                      className="bg-white rounded-xl border border-[#BEC9C8] p-6 flex flex-col gap-4"
                    >
                      <div>
                        <p className="font-mono text-xs text-[#005454]">{guide.readTime}</p>
                        <h2 className="font-display text-xl font-bold text-[#181C1C] mt-1">
                          {guide.title}
                        </h2>
                        <p className="text-sm text-[#3E4948] mt-1">{guide.subtitle}</p>
                      </div>
                      <ul className="flex flex-col gap-3 border-t border-[#E6E9E8] pt-4">
                        {guide.points.map((pt) => (
                          <li key={pt} className="text-sm text-[#3E4948] leading-relaxed flex gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E08E1B] shrink-0 mt-2" aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </section>
              )}

              {/* Trending Strip on Explore */}
              {activePage === 'explore' && (
                <section aria-labelledby="trending-heading" className="flex flex-col gap-5">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h2
                        id="trending-heading"
                        className="font-display text-2xl md:text-3xl font-bold text-[#181C1C]"
                      >
                        Trending in Nakuru
                      </h2>
                      <p className="text-sm md:text-base text-[#3E4948] mt-1">
                        Most-visited landmarks and weekend hotspots right now.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToPage('attractions')}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#005454] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>See all {DESTINATIONS.length}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {trendingDestinations.map((dest) => (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => openDestinationDetail(dest.id)}
                        className="text-left flex items-center gap-4 p-4 bg-white rounded-xl border border-[#BEC9C8] hover:border-[#005454] transition-colors cursor-pointer"
                      >
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#DAE5E4] shrink-0">
                          <DestinationMedia
                            destination={dest}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex flex-col gap-1">
                          <span className="font-mono text-xs text-[#D9385A] font-semibold">
                            #0{dest.trendingRank} Trending
                          </span>
                          <h3 className="font-display text-base font-semibold text-[#181C1C] truncate">
                            {dest.name}
                          </h3>
                          <p className="text-xs text-[#3E4948] truncate">
                            {dest.distance} from CBD · ★ {dest.rating.toFixed(1)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Destination Filter Bar & Grid */}
              {activePage !== 'events' && activePage !== 'travel-guides' && (
                <section
                  id="destinations-directory"
                  aria-label="Nakuru Destinations Directory"
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    {/* Interactive Category Filter Buttons */}
                    {activePage !== 'food-nightlife' && (
                      <div
                        className="flex flex-wrap items-center gap-2"
                        role="group"
                        aria-label="Filter by category"
                      >
                        {CATEGORIES.filter((cat) => {
                          if (activePage === 'nature-wildlife') {
                            return (
                              cat.id === 'all' ||
                              cat.id === 'Wildlife & Parks' ||
                              cat.id === 'Nature & Outdoor'
                            );
                          }
                          return true;
                        }).map((cat) => {
                          const isActive = activeCategory === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => {
                                setActiveCategory(cat.id);
                                trackEvent('filter_applied', { category: cat.id });
                              }}
                              className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                                isActive
                                  ? 'bg-[#005454] text-white'
                                  : 'bg-white text-[#181C1C] border border-[#BEC9C8] hover:bg-[#F1F4F3]'
                              }`}
                            >
                              <CategoryIcon category={cat.id} />
                              <span>{cat.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Sort & Result Count */}
                    <div className="flex items-center justify-between lg:justify-end gap-4 ml-auto">
                      <span className="font-mono text-xs text-[#3E4948] tabular-nums">
                        Showing {filteredDestinations.length}{' '}
                        {filteredDestinations.length === 1 ? 'place' : 'places'}
                      </span>

                      <select
                        aria-label="Sort destinations"
                        value={sortBy}
                        onChange={(e) =>
                          setSortBy(
                            e.target.value as 'featured' | 'rating' | 'distance'
                          )
                        }
                        className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#BEC9C8] text-sm text-[#181C1C] focus:outline-none focus:border-[#005454]"
                      >
                        <option value="featured">Sort: Featured</option>
                        <option value="rating">Sort: Highest Rated</option>
                        <option value="distance">Sort: Nearest CBD</option>
                      </select>
                    </div>
                  </div>

                  {filteredDestinations.length === 0 ? (
                    <div className="p-10 rounded-xl bg-white border border-[#BEC9C8] text-center flex flex-col items-center gap-3">
                      <Compass className="w-8 h-8 text-[#6E7979]" aria-hidden="true" />
                      <h3 className="font-display text-lg font-semibold text-[#181C1C]">
                        No matching places in Nakuru
                      </h3>
                      <p className="text-sm text-[#3E4948]">
                        Try clearing your search or switching back to All Places.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCategory('all');
                          setSearchQuery('');
                        }}
                        className="min-h-[42px] px-5 py-2 rounded-lg bg-[#005454] text-white text-sm font-semibold cursor-pointer"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredDestinations.map((dest) => (
                        <DestinationCard
                          key={dest.id}
                          destination={dest}
                          isSaved={savedIds.includes(dest.id)}
                          onToggleSave={toggleSave}
                          onOpenDetail={openDestinationDetail}
                        />
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* Interactive Rift Valley Map on Explore & Nature */}
              {(activePage === 'explore' || activePage === 'nature-wildlife') && (
                <RiftValleyMap
                  destinations={DESTINATIONS}
                  selectedId={selectedMapId}
                  onSelectPin={(id) => {
                    setSelectedMapId(id);
                    trackEvent('map_pin_selected', { destinationId: id });
                  }}
                  onOpenDetail={openDestinationDetail}
                />
              )}

              {/* Recommended Itineraries on Explore & Travel Guides */}
              {(activePage === 'explore' || activePage === 'travel-guides') && (
                <section aria-labelledby="itineraries-heading" className="flex flex-col gap-6">
                  <div>
                    <h2
                      id="itineraries-heading"
                      className="font-display text-2xl md:text-3xl font-bold text-[#181C1C]"
                    >
                      Recommended Nakuru Itineraries
                    </h2>
                    <p className="text-sm md:text-base text-[#3E4948] mt-1">
                      Ready-to-follow routes combining wildlife sanctuaries, prehistoric heritage, and Nak Vegas nights.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {ITINERARIES.map((route) => (
                      <article
                        key={route.id}
                        className="flex flex-col justify-between p-6 bg-white rounded-xl border border-[#BEC9C8] gap-4"
                      >
                        <div className="flex flex-col gap-2">
                          <p className="font-mono text-xs text-[#005454]">
                            {route.tag}
                          </p>
                          <h3 className="font-display text-xl font-bold text-[#181C1C]">
                            {route.title}
                          </h3>
                          <p className="text-sm text-[#3E4948] leading-relaxed">
                            {route.summary}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-[#E6E9E8]">
                          <span className="font-mono text-xs text-[#3E4948] tabular-nums">
                            {route.estimatedCost}
                          </span>
                          <button
                            type="button"
                            onClick={() => loadItinerary(route.stopIds)}
                            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#005454] text-white hover:bg-[#0D6E6E] text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
                          >
                            Load Route
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-[#BEC9C8] mt-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-display text-lg font-bold text-[#005454]">
              Nak Vegas
            </span>
            <p className="text-sm text-[#3E4948]">
              Tourism discovery for Nakuru County, Kenya · Great Rift Valley
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#3E4948] tabular-nums">
            <span>{DESTINATIONS.length} Curated Destinations</span>
            <span aria-hidden="true">·</span>
            <span>{ITINERARIES.length} Signature Routes</span>
            <span aria-hidden="true">·</span>
            <span>0.3031° S, 36.0800° E</span>
          </div>
        </div>
      </footer>

      <TripDrawer
        open={tripOpen}
        savedDestinations={savedDestinations}
        itineraries={ITINERARIES}
        onClose={() => setTripOpen(false)}
        onRemove={(id) => toggleSave(id)}
        onOpenDetail={openDestinationDetail}
        onLoadItinerary={loadItinerary}
        onClearAll={() => setSavedIds([])}
      />
    </div>
  );
}
