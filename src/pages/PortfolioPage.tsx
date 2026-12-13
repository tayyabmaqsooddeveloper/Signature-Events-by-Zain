import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, Users, X } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/brandData';

interface PortfolioPageProps {
  onCommissionSimilar: (eventType: string) => void;
}

const CATEGORIES: PortfolioCategory[] = ['All', 'Weddings', 'Corporate', 'Private', 'Stage'];

const CATEGORY_TO_SERVICE: Record<PortfolioItem['category'], string> = {
  Weddings: 'Weddings',
  Corporate: 'Corporate Events',
  Private: 'Bride To Be',
  Stage: 'Baraat',
};

export default function PortfolioPage({ onCommissionSimilar }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="relative z-10 pt-28 pb-24 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-[#d4af6e]/20">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#d4af6e] mb-3">
              02 · Curated Archive
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#ece7df] leading-[1.04]">
              Signature Productions
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#b9b0a2]">
              Explore landmark weddings, executive summits, and architectural stage builds across
              Dubai, London, Riyadh, and Lake Como.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#d4af6e] bg-[#d4af6e] text-[#070709] font-semibold'
                      : 'border-[#d4af6e]/25 bg-[#0b0b10] text-[#b9b0a2] hover:text-[#f1dca8]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group surface-onyx overflow-hidden flex flex-col justify-between transition-colors hover:border-[#d4af6e]/50"
            >
              <div
                onClick={() => setSelectedItem(item)}
                className="relative h-64 overflow-hidden bg-[#0c0c10] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090d] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 bg-[#070709]/85 border border-[#d4af6e]/30 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#f1dca8]">
                  {item.category} · {item.year}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-2xl text-[#ece7df] font-medium">{item.title}</h2>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#9e9689]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#d4af6e]" />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#d4af6e]" />
                      {item.guests}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-[#b9b0a2] leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#d4af6e]/15 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-xs uppercase tracking-[0.14em] text-[#ece7df] hover:text-[#f1dca8] cursor-pointer"
                  >
                    Inspect Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onCommissionSimilar(CATEGORY_TO_SERVICE[item.category])}
                    className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] text-[#d4af6e] hover:text-[#f1dca8] cursor-pointer"
                  >
                    Commission Similar <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#050507]/90 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="surface-onyx-strong max-w-3xl w-full overflow-hidden border-[#d4af6e]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80 bg-[#0c0c10]">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-10 h-10 bg-[#070709]/85 border border-[#d4af6e]/40 flex items-center justify-center text-[#ece7df] hover:text-[#f1dca8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#d4af6e]">
                {selectedItem.category} · {selectedItem.location} · {selectedItem.guests}
              </p>
              <h3 className="font-display text-3xl text-[#ece7df] mt-2">{selectedItem.title}</h3>
              <p className="mt-3 text-sm text-[#b9b0a2] leading-relaxed">{selectedItem.summary}</p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {selectedItem.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-xs text-[#ece7df]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af6e] shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  const targetService = CATEGORY_TO_SERVICE[selectedItem.category];
                  setSelectedItem(null);
                  onCommissionSimilar(targetService);
                }}
                className="mt-7 w-full bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#070709] hover:brightness-110 cursor-pointer"
              >
                Book a Similar Production
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
