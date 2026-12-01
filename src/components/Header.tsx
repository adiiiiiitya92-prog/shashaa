import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#sunday-edit', label: 'Desi Edit' },
  { href: '#collection', label: 'Shop All' },
  { href: '#atelier', label: 'Our Story' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ bagCount, onOpenBag }) => {
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {announcementVisible && (
        <div className="relative bg-[#69504A] text-[#FAF4F2] px-10 py-2 text-center text-[11px] sm:text-xs tracking-[0.14em] uppercase whitespace-nowrap overflow-hidden text-ellipsis">
          <span>Shashaa · Your Desi Dream · Free Shipping Above ₹2,999</span>
          <button
            type="button"
            onClick={() => setAnnouncementVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#E8CFCB] hover:text-[#FAF4F2] transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-[#69504A]/15 bg-[#F6ECE9]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3 sm:py-3.5">
          {/* Zone 1: Brand Emblem + Single-line Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-xl sm:text-2xl tracking-[0.18em] uppercase text-[#3A2723] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#69504A]"
          >
            <img
              src="/assets/aistudio/image_dfc83a25.png"
              alt="Shashaa logo"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover border border-[#69504A]/30 shrink-0"
            />
            <span>
              <span className="font-script normal-case tracking-normal text-4xl sm:text-[2.6rem] mr-0.5 leading-none">
                S
              </span>
              <span className="italic font-normal">hashaa</span>
            </span>
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-sm tracking-[0.14em] uppercase text-[#4F3A35]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#3A2723] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#69504A] after:transition-all hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#69504A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Drawer Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag with ${bagCount} items`}
              className="inline-flex items-center gap-2 border border-[#69504A] bg-[#69504A] px-4 py-2 text-xs sm:text-sm tracking-[0.14em] uppercase text-[#FAF4F2] transition-colors hover:bg-[#4F3A35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A] whitespace-nowrap shrink-0 tabular-lining"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
              <span>Bag ({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex md:hidden h-10 w-10 items-center justify-center border border-[#69504A]/25 bg-[#FAF4F2] text-[#3A2723]"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#69504A]/15 bg-[#FAF4F2] px-6 py-4"
          >
            <ul className="flex flex-col divide-y divide-[#69504A]/10">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 text-sm tracking-[0.16em] uppercase text-[#3A2723] hover:text-[#69504A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
};
