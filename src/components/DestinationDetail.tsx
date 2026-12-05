import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Clock,
  Compass,
  ExternalLink,
  Lightbulb,
  MapPin,
  Star,
  Ticket,
} from 'lucide-react';
import type { Destination, VisitorReview } from '../data/nakuruData';
import { DestinationMedia } from './DestinationMedia';
import { DestinationCard } from './DestinationCard';

interface DestinationDetailProps {
  destination: Destination;
  relatedDestinations: Destination[];
  userReviews: VisitorReview[];
  isSaved: boolean;
  savedIds: string[];
  onBack: () => void;
  onToggleSave: (id: string) => void;
  onOpenDetail: (id: string) => void;
  onAddReview: (destId: string, review: Omit<VisitorReview, 'id' | 'date'>) => void;
}

export function DestinationDetail({
  destination,
  relatedDestinations,
  userReviews,
  isSaved,
  savedIds,
  onBack,
  onToggleSave,
  onOpenDetail,
  onAddReview,
}: DestinationDetailProps) {
  const [author, setAuthor] = useState('');
  const [origin, setOrigin] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const allReviews = [...userReviews, ...destination.reviews];
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${destination.lat},${destination.lng}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    onAddReview(destination.id, {
      author: author.trim(),
      origin: origin.trim() || 'Nakuru Visitor',
      rating,
      comment: comment.trim(),
    });
    setAuthor('');
    setOrigin('');
    setRating(5);
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="flex flex-col gap-10">
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-white border border-[#BEC9C8] text-[#181C1C] hover:bg-[#F1F4F3] text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Explore</span>
        </button>

        <div className="flex items-center gap-2">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-white border border-[#BEC9C8] text-[#181C1C] hover:bg-[#F1F4F3] text-sm font-semibold transition-colors"
          >
            <span>Open in Maps</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onToggleSave(destination.id)}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#D9385A] text-white'
                : 'bg-[#005454] text-white hover:bg-[#0D6E6E]'
            }`}
          >
            <Bookmark
              className="w-4 h-4"
              fill={isSaved ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Saved to Trip' : 'Save to Trip'}</span>
          </button>
        </div>
      </div>

      {/* Hero Photo & Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 relative min-h-[320px] md:min-h-[420px] rounded-xl overflow-hidden border border-[#BEC9C8] bg-[#DAE5E4]">
          <DestinationMedia
            destination={destination}
            priority
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col justify-end p-6 md:p-8">
            <p className="font-mono text-xs text-[#9DEDEC]">
              {destination.category} · {destination.coords}
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mt-1 text-balance">
              {destination.name}
            </h1>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-xl border border-[#BEC9C8] p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#E6E9E8] pb-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-[#E08E1B] fill-[#E08E1B]" aria-hidden="true" />
                <span className="font-display text-2xl font-bold text-[#181C1C] tabular-nums">
                  {destination.rating.toFixed(1)}
                </span>
                <span className="text-sm text-[#3E4948] tabular-nums">
                  ({destination.reviewCount + userReviews.length} reviews)
                </span>
              </div>
              <span className="font-mono text-xs text-[#005454] tabular-nums">
                {destination.distance} from CBD
              </span>
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#005454] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#181C1C]">Opening Hours</p>
                  <p className="text-[#3E4948] tabular-nums">{destination.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Ticket className="w-4 h-4 text-[#005454] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#181C1C]">Entry &amp; Pricing</p>
                  <p className="text-[#3E4948]">{destination.entryFee}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Compass className="w-4 h-4 text-[#005454] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#181C1C]">Best Time to Visit</p>
                  <p className="text-[#3E4948]">{destination.bestTime}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#005454] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#181C1C]">Getting There</p>
                  <p className="text-[#3E4948]">{destination.gettingThere}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#F1F4F3] border border-[#DAE5E4] flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-[#005454] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-[#181C1C] leading-relaxed">
              <span className="font-semibold">Local Tip:</span> {destination.tip}
            </p>
          </div>
        </div>
      </section>

      {/* Story & Highlights */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-xl border border-[#BEC9C8] p-6 md:p-8 flex flex-col gap-4">
          <h2 className="font-display text-2xl font-bold text-[#181C1C]">
            About {destination.shortLabel}
          </h2>
          <p className="text-base text-[#3E4948] leading-relaxed max-w-prose">
            {destination.fullStory}
          </p>
        </div>

        <div className="lg:col-span-5 bg-white rounded-xl border border-[#BEC9C8] p-6 md:p-8 flex flex-col gap-4">
          <h2 className="font-display text-xl font-bold text-[#181C1C]">
            Key Highlights
          </h2>
          <ul className="flex flex-col gap-2.5">
            {destination.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-[#181C1C] py-2 border-b border-[#E6E9E8] last:border-b-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#005454] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visitor Recommendations & Add Tip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2 className="font-display text-2xl font-bold text-[#181C1C]">
            Visitor Recommendations
          </h2>
          <div className="flex flex-col gap-4">
            {allReviews.map((review) => (
              <article
                key={review.id}
                className="bg-white rounded-xl border border-[#BEC9C8] p-5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#181C1C]">
                      {review.author}
                    </h3>
                    <p className="text-xs text-[#3E4948]">
                      {review.origin} · {review.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold text-[#181C1C] tabular-nums">
                    <Star className="w-4 h-4 text-[#E08E1B] fill-[#E08E1B]" aria-hidden="true" />
                    <span>{review.rating}.0</span>
                  </div>
                </div>
                <p className="text-sm text-[#3E4948] leading-relaxed">
                  {review.comment}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl border border-[#BEC9C8] p-6 flex flex-col gap-4"
          >
            <h3 className="font-display text-xl font-bold text-[#181C1C]">
              Share a Visitor Tip
            </h3>
            <p className="text-sm text-[#3E4948]">
              Help fellow Nakuru travelers with recent gate timings, food picks, or scenic spots.
            </p>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="review-author" className="text-xs font-semibold text-[#181C1C]">
                Your Name
              </label>
              <input
                id="review-author"
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Amina Otieno"
                className="min-h-[42px] px-3.5 py-2 rounded-lg border border-[#BEC9C8] bg-[#F7FAF9] text-sm text-[#181C1C] focus:outline-none focus:border-[#005454]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="review-origin" className="text-xs font-semibold text-[#181C1C]">
                  City / Origin
                </label>
                <input
                  id="review-origin"
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="e.g. Nairobi, KE"
                  className="min-h-[42px] px-3.5 py-2 rounded-lg border border-[#BEC9C8] bg-[#F7FAF9] text-sm text-[#181C1C] focus:outline-none focus:border-[#005454]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="review-rating" className="text-xs font-semibold text-[#181C1C]">
                  Rating
                </label>
                <select
                  id="review-rating"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="min-h-[42px] px-3 py-2 rounded-lg border border-[#BEC9C8] bg-[#F7FAF9] text-sm text-[#181C1C] focus:outline-none focus:border-[#005454]"
                >
                  <option value={5}>5 Stars — Must Visit</option>
                  <option value={4}>4 Stars — Great</option>
                  <option value={3}>3 Stars — Good</option>
                  <option value={2}>2 Stars — Fair</option>
                  <option value={1}>1 Star — Skip</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="review-comment" className="text-xs font-semibold text-[#181C1C]">
                Your Recommendation
              </label>
              <textarea
                id="review-comment"
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What should visitors know before going?"
                className="p-3.5 rounded-lg border border-[#BEC9C8] bg-[#F7FAF9] text-sm text-[#181C1C] focus:outline-none focus:border-[#005454]"
              />
            </div>

            <button
              type="submit"
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#005454] text-white hover:bg-[#0D6E6E] text-sm font-semibold transition-colors cursor-pointer"
            >
              Post Recommendation
            </button>

            {submitted && (
              <p className="text-xs font-semibold text-[#1B7A5A]" role="status">
                Thank you! Your Nakuru recommendation has been added.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Related Destinations */}
      {relatedDestinations.length > 0 && (
        <section className="flex flex-col gap-5">
          <h2 className="font-display text-2xl font-bold text-[#181C1C]">
            Explore Nearby in Nakuru
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedDestinations.map((rel) => (
              <DestinationCard
                key={rel.id}
                destination={rel}
                isSaved={savedIds.includes(rel.id)}
                onToggleSave={onToggleSave}
                onOpenDetail={onOpenDetail}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
