import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, Heart, Search, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, type GarmentSize, type Product } from './data/products';
import {
  addToCart,
  calculateCartTotals,
  filterAndSortProducts,
  removeFromCart,
  updateCartQuantity,
  type CartItem,
  type CategoryFilter,
  type CurrencyCode,
  type SortOption,
} from './utils/storeLogic';
import { Header } from './components/Header';
import { CalligraphicHeading } from './components/CalligraphicHeading';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { AtelierStorySection } from './components/AtelierStorySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

const STORAGE_CART_KEY = 'shashaa_cart_v1';
const STORAGE_WISHLIST_KEY = 'shashaa_wishlist_v1';

const CATEGORY_TABS: CategoryFilter[] = ['All', 'Tops', 'Bottoms', 'Dresses', 'Co-ords'];

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => loadStoredJson(STORAGE_CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadStoredJson(STORAGE_WISHLIST_KEY, [])
  );
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [readyToShipOnly, setReadyToShipOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishlist]);

  useEffect(() => {
    if (!statusNotice) return;
    const timer = window.setTimeout(() => setStatusNotice(null), 2800);
    return () => window.clearTimeout(timer);
  }, [statusNotice]);

  const sundayEditProducts = useMemo(
    () => PRODUCTS.filter((item) => item.isFeatured),
    []
  );

  const filteredProducts = useMemo(() => {
    const base = filterAndSortProducts(PRODUCTS, {
      category,
      searchQuery,
      sortBy,
      readyToShipOnly,
    });
    if (savedOnly) {
      return base.filter((item) => wishlist.includes(item.id));
    }
    return base;
  }, [category, searchQuery, sortBy, readyToShipOnly, savedOnly, wishlist]);

  const totals = useMemo(() => calculateCartTotals(cart), [cart]);

  const heritageCoord = useMemo(
    () => PRODUCTS.find((p) => p.id === 'shashaa-desi-coord-set') ?? PRODUCTS[0],
    []
  );

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToBag = (product: Product, size: GarmentSize) => {
    setCart((prev) => addToCart(prev, product, size, 1));
    setSelectedProduct(null);
    setBagOpen(true);
    setStatusNotice(`Added ${product.name} (${size}) to your bag.`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize: GarmentSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    handleAddToBag(product, defaultSize);
  };

  const handleUpdateQuantity = (productId: string, size: GarmentSize, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, productId, size, delta));
  };

  const handleRemoveItem = (productId: string, size: GarmentSize) => {
    setCart((prev) => removeFromCart(prev, productId, size));
  };

  const handleResetFilters = () => {
    setCategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setReadyToShipOnly(false);
    setSavedOnly(false);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F6ECE9] text-[#3A2723]">
      <Header bagCount={totals.itemCount} onOpenBag={() => setBagOpen(true)} />

      {/* Screen-reader & polite live feedback */}
      <div aria-live="polite" className="sr-only">
        {statusNotice ?? ''}
      </div>

      <main>
        {/* Campaign Hero inspired by ishmuseum.com in Blush Nude & Muted Cocoa */}
        <section className="relative w-full overflow-hidden bg-[#69504A]">
          <div className="relative h-[78vh] min-h-[540px] max-h-[820px] w-full">
            <img
              src="/src/assets/images/hero_noor_campaign_1796024905388.jpg"
              alt="Three women dressed in Shashaa muted cocoa embroidered bustiers and blush nude linen trousers"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            {/* Measured contrast scrim for crisp hero typography */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#3A2723]/84 via-[#3A2723]/32 to-[#3A2723]/15"
            />

            <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-5xl flex-col items-center px-6 pb-12 sm:pb-16 text-center text-[#FAF4F2]">
              <p className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#E8CFCB]">
                Your Desi Dream · Handcrafted in India
              </p>

              <h1 className="mt-2 font-script text-7xl sm:text-8xl lg:text-[6.25rem] font-normal leading-[0.92] text-[#FAF4F2] drop-shadow-sm [text-wrap:balance]">
                Shashaa
              </h1>

              <p className="mt-3 max-w-xl text-base sm:text-xl italic tracking-wide text-[#F6ECE9]/95">
                Slow days, poetic desi silhouettes — tailored in blush-nude cotton-linen and muted
                cocoa silk.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 border border-[#FAF4F2] bg-[#FAF4F2] px-7 py-3 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#3A2723] font-medium transition-colors duration-150 hover:bg-[#D8AFA8] hover:border-[#D8AFA8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF4F2] whitespace-nowrap"
                >
                  <span>Explore Collection</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(heritageCoord)}
                  className="inline-flex items-center border border-[#FAF4F2]/70 bg-[#3A2723]/35 px-6 py-3 text-xs sm:text-sm tracking-[0.16em] uppercase text-[#FAF4F2] backdrop-blur-[2px] transition-colors duration-150 hover:bg-[#69504A] hover:border-[#69504A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF4F2] whitespace-nowrap"
                >
                  Shop Desi Dream Co-ord
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: The Desi Dream Edit — Blush Nude Band */}
        <section
          id="sunday-edit"
          className="border-b border-[#69504A]/15 bg-[#D8AFA8] py-20 sm:py-24 px-6"
        >
          <div className="mx-auto max-w-7xl">
            <p className="text-center text-xs tracking-[0.22em] uppercase text-[#4F3A35]">
              Slow Days, Good Outfits · Shashaa
            </p>
            <CalligraphicHeading
              text="The Desi Dream Edit"
              subtitle="Our three signature silhouettes, tailored in washed blush linen and muted cocoa lace."
              className="mt-1"
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {sundayEditProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  currency={currency}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onSelect={setSelectedProduct}
                  onQuickAdd={handleQuickAdd}
                  surface="blush"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Loved By You — Full Interactive Catalog on Soft Blush Parchment */}
        <section id="collection" className="bg-[#F6ECE9] py-20 sm:py-24 px-6">
          <div className="mx-auto max-w-7xl">
            <p className="text-center text-xs tracking-[0.22em] uppercase text-[#69504A]">
              Season&apos;s Top Picks
            </p>
            <CalligraphicHeading
              text="Loved By You"
              subtitle="Filter by silhouette, search fabrics, or switch currency across our entire small-batch archive."
              className="mt-1"
            />

            {/* Interactive Collection Filter & Search Bar */}
            <div className="mt-12 border-y border-[#69504A]/18 py-4 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3.5">
              {/* Category Segmented Tabs */}
              <div
                className="flex flex-wrap sm:flex-nowrap items-center gap-1 shrink-0"
                role="tablist"
                aria-label="Filter garments by category"
              >
                {CATEGORY_TABS.map((tab) => {
                  const active = category === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(tab)}
                      className={`px-3.5 py-2 text-xs tracking-[0.14em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A] ${
                        active
                          ? 'bg-[#69504A] text-[#FAF4F2]'
                          : 'bg-transparent text-[#4F3A35] hover:bg-[#E8CFCB]/70'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* Utility Controls: Search, Ready to Ship, Saved, Sort, Currency */}
              <div className="flex flex-wrap xl:flex-nowrap items-center gap-2 shrink-0">
                <div className="relative flex-1 sm:flex-initial w-full sm:w-48">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#69504A]"
                    aria-hidden="true"
                  />
                  <label htmlFor="catalog-search" className="sr-only">
                    Search collection
                  </label>
                  <input
                    id="catalog-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search silhouettes..."
                    className="w-full border border-[#69504A]/25 bg-[#FAF4F2] pl-9 pr-3 py-2 text-sm text-[#3A2723] placeholder:text-[#7C615A]/75 focus:border-[#69504A] focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setReadyToShipOnly((prev) => !prev)}
                  aria-pressed={readyToShipOnly}
                  className={`border px-3 py-2 text-xs tracking-[0.12em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    readyToShipOnly
                      ? 'border-[#69504A] bg-[#69504A] text-[#FAF4F2]'
                      : 'border-[#69504A]/25 bg-[#FAF4F2] text-[#4F3A35] hover:border-[#69504A]'
                  }`}
                >
                  Ready to Ship
                </button>

                <button
                  type="button"
                  onClick={() => setSavedOnly((prev) => !prev)}
                  aria-pressed={savedOnly}
                  className={`inline-flex items-center gap-1.5 border px-3 py-2 text-xs tracking-[0.12em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 tabular-lining ${
                    savedOnly
                      ? 'border-[#69504A] bg-[#69504A] text-[#FAF4F2]'
                      : 'border-[#69504A]/25 bg-[#FAF4F2] text-[#4F3A35] hover:border-[#69504A]'
                  }`}
                >
                  <Heart
                    className="h-3.5 w-3.5"
                    fill={savedOnly ? 'currentColor' : 'none'}
                  />
                  <span>Saved ({wishlist.length})</span>
                </button>

                <div className="inline-flex items-center border border-[#69504A]/25 bg-[#FAF4F2] px-2 shrink-0">
                  <SlidersHorizontal
                    className="h-3.5 w-3.5 text-[#69504A] mr-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  <label htmlFor="catalog-sort" className="sr-only">
                    Sort garments
                  </label>
                  <select
                    id="catalog-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-transparent py-2 pr-1 text-xs tracking-[0.1em] uppercase text-[#3A2723] focus:outline-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>

                <label htmlFor="currency-select" className="sr-only">
                  Currency
                </label>
                <select
                  id="currency-select"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="border border-[#69504A]/25 bg-[#FAF4F2] px-2.5 py-2 text-xs tracking-[0.12em] uppercase text-[#3A2723] focus:border-[#69504A] focus:outline-none shrink-0"
                >
                  <option value="INR">INR ₹</option>
                  <option value="USD">USD $</option>
                  <option value="GBP">GBP £</option>
                </select>
              </div>
            </div>

            {/* Catalog Results Count */}
            <div className="mt-5 flex items-center justify-between text-xs tracking-[0.14em] uppercase text-[#69504A] tabular-lining">
              <p data-testid="catalog-count">
                Showing {filteredProducts.length} of {PRODUCTS.length} pieces
              </p>
              {(category !== 'All' || searchQuery || readyToShipOnly || savedOnly) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="underline underline-offset-4 hover:text-[#3A2723] transition-colors"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {/* Product Grid or Empty State */}
            {filteredProducts.length > 0 ? (
              <div
                className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
                data-testid="catalog-grid"
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onSelect={setSelectedProduct}
                    onQuickAdd={handleQuickAdd}
                    surface="veil"
                  />
                ))}
              </div>
            ) : (
              <div className="mt-12 border border-[#69504A]/20 bg-[#FAF4F2] px-6 py-16 text-center">
                <p className="text-2xl italic text-[#3A2723]">
                  No silhouettes match your current selection.
                </p>
                <p className="mt-2 text-sm text-[#69504A]">
                  Try clearing your search term or exploring all small-batch pieces.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 border border-[#69504A] bg-[#69504A] px-6 py-2.5 text-xs tracking-[0.16em] uppercase text-[#FAF4F2] hover:bg-[#4F3A35] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Section 3: The Atelier Story & Styled By Our Girls */}
        <AtelierStorySection
          featuredLooks={PRODUCTS.slice(0, 4)}
          onSelectProduct={setSelectedProduct}
        />

        {/* Section 4: Frequently Asked Questions */}
        <FaqSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        currency={currency}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={bagOpen}
        cart={cart}
        currency={currency}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
