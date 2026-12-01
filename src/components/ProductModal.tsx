import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Heart, Ruler, X } from 'lucide-react';
import { SIZE_CHART, type GarmentSize, type Product } from '../data/products';
import { formatPrice, type CurrencyCode } from '../utils/storeLogic';

interface ProductModalProps {
  product: Product | null;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, size: GarmentSize) => void;
  onToggleWishlist: (productId: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  currency,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}) => {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setShowSizeGuide(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2723]/55 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden border border-[#69504A]/25 bg-[#F6ECE9] text-[#3A2723] shadow-2xl flex flex-col md:grid md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close garment details"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center border border-[#69504A]/20 bg-[#FAF4F2] text-[#3A2723] transition-colors hover:bg-[#69504A] hover:text-[#FAF4F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[4/3] md:aspect-auto md:h-full max-h-[42vh] md:max-h-[90vh] bg-[#E8CFCB]/60 overflow-hidden shrink-0">
          <img
            src={product.image}
            alt={`${product.name} — ${product.subtitle}`}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${product.imagePosition ?? 'object-top'}`}
          />
        </div>

        <div className="flex flex-col max-h-[48vh] md:max-h-[90vh] overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 lg:px-9 lg:pt-9 lg:pb-6">
            <p className="text-xs tracking-[0.16em] uppercase text-[#69504A] pr-10">
              {product.collection}
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              {product.category}
              {product.readyToShip && (
                <>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  Ready to Ship
                </>
              )}
            </p>

            <h2
              id="product-modal-title"
              className="mt-2 text-2xl sm:text-3xl font-normal tracking-[0.04em] text-[#3A2723]"
            >
              <span className="font-script text-5xl sm:text-[3.4rem] mr-0.5 leading-none">
                {product.name.charAt(0)}
              </span>
              <span className="italic">{product.name.slice(1)}</span>
            </h2>

            <p className="mt-1 text-base italic text-[#69504A]">{product.subtitle}</p>

            <div className="mt-3.5 flex items-baseline gap-3 border-b border-[#69504A]/15 pb-3.5 tabular-lining">
              <span className="text-2xl font-semibold text-[#3A2723]">
                {formatPrice(product.priceInr, currency)}
              </span>
              {product.compareAtInr && (
                <span className="text-base text-[#7C615A] line-through">
                  {formatPrice(product.compareAtInr, currency)}
                </span>
              )}
              <span className="text-xs tracking-wide text-[#69504A]">
                Inclusive of all taxes
              </span>
            </div>

            <p className="mt-4 text-base leading-relaxed text-[#3A2723]/90">
              {product.description}
            </p>

            {/* Size Picker */}
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <span className="text-sm tracking-[0.12em] uppercase text-[#3A2723] font-medium">
                  Select Size · {selectedSize}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  aria-expanded={showSizeGuide}
                  className="inline-flex items-center gap-1.5 text-sm italic text-[#69504A] underline underline-offset-4 hover:text-[#3A2723] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A]"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  <span>Size Guide</span>
                  {showSizeGuide ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Garment size">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[46px] h-10 px-3 border text-sm tracking-[0.1em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A] ${
                        active
                          ? 'border-[#69504A] bg-[#69504A] text-[#FAF4F2] font-medium'
                          : 'border-[#69504A]/25 bg-[#FAF4F2] text-[#3A2723] hover:border-[#69504A]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-3.5 border border-[#69504A]/20 bg-[#FAF4F2] p-3">
                  <table className="w-full text-left text-sm tabular-lining">
                    <thead>
                      <tr className="border-b border-[#69504A]/15 text-xs tracking-[0.12em] uppercase text-[#69504A]">
                        <th className="py-1 font-medium">Size</th>
                        <th className="py-1 font-medium">Bust</th>
                        <th className="py-1 font-medium">Waist</th>
                        <th className="py-1 font-medium">Hip</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_CHART.map((row) => (
                        <tr
                          key={row.size}
                          className="border-b last:border-b-0 border-[#69504A]/10 text-[#3A2723]"
                        >
                          <td className="py-1 font-medium">{row.size}</td>
                          <td className="py-1">{row.bust}</td>
                          <td className="py-1">{row.waist}</td>
                          <td className="py-1">{row.hip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Provenance & Fabric details */}
            <dl className="mt-5 space-y-2 border-t border-[#69504A]/15 pt-4 text-sm">
              <div className="grid grid-cols-[84px_1fr] gap-2">
                <dt className="tracking-[0.1em] uppercase text-xs text-[#69504A] pt-0.5">
                  Fabric
                </dt>
                <dd className="text-[#3A2723]">{product.fabric}</dd>
              </div>
              <div className="grid grid-cols-[84px_1fr] gap-2">
                <dt className="tracking-[0.1em] uppercase text-xs text-[#69504A] pt-0.5">
                  Fit Note
                </dt>
                <dd className="text-[#3A2723]">{product.fitNote}</dd>
              </div>
              <div className="grid grid-cols-[84px_1fr] gap-2">
                <dt className="tracking-[0.1em] uppercase text-xs text-[#69504A] pt-0.5">
                  Care
                </dt>
                <dd className="text-[#3A2723]">{product.care}</dd>
              </div>
            </dl>
          </div>

          {/* Always-visible Contiguous Purchase Bar */}
          <div className="shrink-0 flex items-center gap-3 border-t border-[#69504A]/20 bg-[#FAF4F2] px-6 sm:px-8 lg:px-9 py-4">
            <button
              type="button"
              onClick={() => onAddToBag(product, selectedSize)}
              className="flex-1 bg-[#69504A] px-6 py-3 text-sm tracking-[0.16em] uppercase text-[#FAF4F2] transition-colors duration-150 hover:bg-[#4F3A35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A] whitespace-nowrap"
            >
              Add to Bag · {formatPrice(product.priceInr, currency)}
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={
                isWishlisted
                  ? `Remove ${product.name} from saved pieces`
                  : `Save ${product.name} to wishlist`
              }
              aria-pressed={isWishlisted}
              className="flex h-[46px] w-[46px] shrink-0 items-center justify-center border border-[#69504A]/30 bg-[#F6ECE9] text-[#69504A] transition-colors duration-150 hover:bg-[#69504A] hover:text-[#FAF4F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A]"
            >
              <Heart
                className="h-4 w-4"
                fill={isWishlisted ? 'currentColor' : 'none'}
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
