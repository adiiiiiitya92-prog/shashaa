import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ENTRIES } from '../data/products';
import { CalligraphicHeading } from './CalligraphicHeading';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ENTRIES[0].id);

  return (
    <section
      id="faq"
      className="border-t border-[#69504A]/15 bg-[#E8CFCB]/60 py-20 sm:py-24 px-6"
    >
      <div className="mx-auto max-w-4xl">
        <CalligraphicHeading
          text="Frequently Asked"
          subtitle="Everything you should know about sizing, small-batch dispatch, and caring for natural weaves."
        />

        <div className="mt-12 space-y-4">
          {FAQ_ENTRIES.map((entry) => {
            const isOpen = openId === entry.id;
            return (
              <div
                key={entry.id}
                className="overflow-hidden border border-[#69504A]/25 bg-[#FAF4F2]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${entry.id}`}
                  onClick={() => setOpenId(isOpen ? '' : entry.id)}
                  className="group relative flex w-full items-center justify-between overflow-hidden px-6 py-6 sm:px-8 sm:py-7 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FAF4F2]"
                >
                  {/* Softly tinted editorial photograph strip echoing the vintage reference FAQ bars */}
                  <img
                    src={entry.image}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover object-center scale-105 opacity-35 transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#69504A]/78 transition-colors duration-200 group-hover:bg-[#57403B]/82"
                  />

                  <span className="relative z-10 text-lg sm:text-xl tracking-[0.14em] uppercase text-[#FAF4F2] font-normal">
                    {entry.question}
                  </span>

                  <ChevronDown
                    className={`relative z-10 h-5 w-5 shrink-0 text-[#E8CFCB] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.6}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${entry.id}`}
                    className="border-t border-[#69504A]/15 bg-[#FAF4F2] px-6 py-6 sm:px-8 text-base sm:text-lg leading-relaxed text-[#3A2723]/90"
                  >
                    {entry.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
