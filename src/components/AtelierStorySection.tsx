import React from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import type { Product } from '../data/products';
import { CalligraphicHeading } from './CalligraphicHeading';

const INSTAGRAM_URL =
  'https://www.instagram.com/shashaa_yourdesidream?bqrl=MWl0ZW05eDRjeHNjaw%3D%3D';

interface AtelierStorySectionProps {
  featuredLooks: Product[];
  onSelectProduct: (product: Product) => void;
}

export const AtelierStorySection: React.FC<AtelierStorySectionProps> = ({
  featuredLooks,
  onSelectProduct,
}) => {
  return (
    <section
      id="atelier"
      className="border-t border-[#69504A]/15 bg-[#D8AFA8] py-20 sm:py-24 px-6 text-[#3A2723]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Vintage Oval Portrait Frame inspired by reference Image 2 */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[360px] p-3 border border-[#69504A]/40 rounded-[999px] bg-[#E8CFCB]/50">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[999px] border border-[#69504A]/50 bg-[#69504A]/10">
                <img
                  src="/src/assets/images/product_cocoa_silk_midi_1796024910845.jpg"
                  alt="Amara Cocoa Silk Midi draped in sunlit Indian heritage archway"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3A2723]/55 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-8 text-center px-4">
                  <span className="font-script text-3xl sm:text-4xl text-[#FAF4F2] drop-shadow-sm">
                    Your Desi Dream
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs tracking-[0.16em] uppercase text-[#4F3A35]">
              Shashaa · Handcrafted in India
            </p>
          </div>

          {/* Right: Editorial Narrative + Styled By Shashaa Girls Lookbook Links */}
          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <img
                src="/assets/aistudio/image_dfc83a25.png"
                alt="Shashaa — Your Desi Dream official emblem"
                className="h-24 w-24 shrink-0 border border-[#69504A]/35 object-cover shadow-sm"
              />
              <CalligraphicHeading
                text="Our Story"
                subtitle="Shashaa brings your desi dream to life in handwoven blush linens, delicate cottons, and muted cocoa silks."
                align="left"
              />
            </div>

            <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[#3A2723]/95 max-w-2xl">
              <p>
                Every silhouette at Shashaa begins with Indian textiles chosen for how softly they
                drape and age. We pair nostalgic desi craftsmanship with effortless everyday cuts
                in warm blush clay and muted cocoa palettes.
              </p>
              <p className="italic text-[#4F3A35]">
                Small-batch pieces made for sunlit afternoon chai, festive evenings, and slow
                weekends—crafted to feel like your favorite heirloom from day one.
              </p>
            </div>

            {/* Quiet Curatorial Provenance Strip */}
            <dl className="mt-8 grid grid-cols-3 gap-6 border-y border-[#69504A]/25 py-5 tabular-lining">
              <div>
                <dt className="text-xs tracking-[0.14em] uppercase text-[#4F3A35]">Batch Size</dt>
                <dd className="mt-1 text-2xl sm:text-3xl font-normal text-[#3A2723]">30 pcs</dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.14em] uppercase text-[#4F3A35]">Natural Fiber</dt>
                <dd className="mt-1 text-2xl sm:text-3xl font-normal text-[#3A2723]">100%</dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.14em] uppercase text-[#4F3A35]">Custom Hem</dt>
                <dd className="mt-1 text-2xl sm:text-3xl font-normal text-[#3A2723]">Included</dd>
              </div>
            </dl>

            {/* Interactive Styled By Shashaa Girls Lookbook List */}
            <div className="mt-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="text-xs tracking-[0.18em] uppercase text-[#4F3A35]">
                  Styled By Shashaa Girls · Tap a Silhouette to Explore
                </p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#3A2723] underline underline-offset-4 hover:text-[#4F3A35] whitespace-nowrap"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>@shashaa_yourdesidream</span>
                </a>
              </div>
              <div className="divide-y divide-[#69504A]/20 border-y border-[#69504A]/20">
                {featuredLooks.map((look, index) => (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => onSelectProduct(look)}
                    className="group flex w-full items-center justify-between py-3.5 text-left transition-colors hover:bg-[#FAF4F2]/30 px-2 -mx-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A2723]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs tracking-[0.14em] text-[#4F3A35] tabular-lining">
                        0{index + 1}.
                      </span>
                      <span className="text-lg sm:text-xl font-medium text-[#3A2723] group-hover:italic">
                        {look.name}
                      </span>
                      <span className="hidden sm:inline text-sm italic text-[#4F3A35]">
                        — {look.subtitle}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs tracking-[0.14em] uppercase text-[#3A2723] whitespace-nowrap">
                      <span>View Piece</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
