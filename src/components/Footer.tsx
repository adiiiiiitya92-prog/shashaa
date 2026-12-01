import React, { useState } from 'react';
import { ArrowRight, Check, Instagram } from 'lucide-react';
import { CalligraphicHeading } from './CalligraphicHeading';

const INSTAGRAM_URL =
  'https://www.instagram.com/shashaa_yourdesidream?bqrl=MWl0ZW05eDRjeHNjaw%3D%3D';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contact" className="bg-[#69504A] text-[#FAF4F2]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#FAF4F2]/15">
          {/* Brand Emblem & Studio Contact */}
          <div className="md:col-span-5">
            <div className="flex items-start gap-4">
              <img
                src="/assets/aistudio/image_dfc83a25.png"
                alt="Shashaa — Your Desi Dream official logo"
                className="h-20 w-20 shrink-0 border border-[#D8AFA8]/40 object-cover"
              />
              <CalligraphicHeading
                text="Shashaa"
                subtitle="Your desi dream — slow-crafted Indian silhouettes in blush nude and muted cocoa."
                align="left"
                tone="light"
              />
            </div>

            <div className="mt-6 space-y-2 text-sm text-[#E8CFCB]">
              <p>Handcrafted in India · Tuesday – Sunday · 11:00 to 19:30 IST</p>
              <p>
                Concierge:{' '}
                <a
                  href="mailto:hello@shashaa.in"
                  className="text-[#FAF4F2] underline underline-offset-4 hover:text-[#D8AFA8]"
                >
                  hello@shashaa.in
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#D8AFA8]/45 px-4 py-2 text-xs tracking-[0.14em] uppercase text-[#FAF4F2] transition-colors hover:bg-[#D8AFA8] hover:text-[#3A2723]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Follow @shashaa_yourdesidream</span>
                </a>
              </p>
            </div>
          </div>

          {/* Boutique Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs tracking-[0.18em] uppercase text-[#D8AFA8]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-base text-[#FAF4F2]/90">
              <li>
                <a href="#sunday-edit" className="hover:text-[#D8AFA8] transition-colors">
                  The Desi Dream Edit
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-[#D8AFA8] transition-colors">
                  Shop Full Collection
                </a>
              </li>
              <li>
                <a href="#atelier" className="hover:text-[#D8AFA8] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#D8AFA8] transition-colors">
                  Sizing, Shipping &amp; Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Private Preview Newsletter */}
          <div className="md:col-span-4">
            <h3 className="text-xs tracking-[0.18em] uppercase text-[#D8AFA8]">
              Letters From Shashaa
            </h3>
            <p className="mt-4 text-sm italic text-[#E8CFCB] leading-relaxed">
              Receive early invitations to limited small-batch drops and private desi edits.
            </p>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2.5 border border-[#D8AFA8]/40 bg-[#4F3A35]/60 px-4 py-3 text-sm text-[#FAF4F2]">
                <Check className="h-4 w-4 text-[#D8AFA8] shrink-0" />
                <span>You are on the Shashaa private list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-5">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for studio letters
                </label>
                <div className="flex border border-[#D8AFA8]/45 bg-[#4F3A35]/40 focus-within:border-[#FAF4F2]">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Your email address"
                    className="w-full bg-transparent px-4 py-2.5 text-sm text-[#FAF4F2] placeholder:text-[#E8CFCB]/70 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to Shashaa letters"
                    className="flex items-center justify-center bg-[#D8AFA8] px-4 text-[#3A2723] transition-colors hover:bg-[#E8CFCB] shrink-0"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-1.5 text-xs text-[#F6ECE9]">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-[0.12em] uppercase text-[#E8CFCB]/85">
          <p>© {new Date().getFullYear()} Shashaa · Your Desi Dream. Crafted Slowly in India.</p>
          <p>Blush Nude &amp; Muted Cocoa Edition</p>
        </div>
      </div>
    </footer>
  );
};
