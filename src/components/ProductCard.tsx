import React, { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import type { Product } from '../data/products';
import { formatPrice, type CurrencyCode } from '../utils/storeLogic';

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  surface?: 'blush' | 'veil';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onSelect,
  onQuickAdd,
  surface = 'veil',
}) => {
  const [imgError, setImgError] = useState(false);

  const cardBg =
    surface === 'blush'
      ? 'bg-[#F6ECE9]/80 border-[#69504A]/20'
      : 'bg-[#FAF4F2] border-[#69504A]/15';

  return (
    <article
      className={`group flex flex-col border ${cardBg} transition-transform duration-200 ease-out hover:-translate-y-0.5`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8CFCB]/60">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#69504A]"
          aria-label={`View details for ${product.name}`}
        >
          {!imgError ? (
            <img
              src={product.image}
              alt={`${product.name} — ${product.subtitle}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover ${
                product.imagePosition ?? 'object-top'
              } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#E8CFCB] to-[#D8AFA8] p-6 text-center text-[#3A2723]">
              <span className="font-script text-4xl">{product.name.charAt(0)}</span>
              <span className="mt-2 text-sm tracking-widest uppercase">{product.name}</span>
            </div>
          )}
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
          className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center border border-[#69504A]/20 bg-[#FAF4F2]/90 text-[#69504A] transition-colors duration-150 hover:bg-[#69504A] hover:text-[#FAF4F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A]"
        >
          <Heart
            className="h-4 w-4"
            fill={isWishlisted ? 'currentColor' : 'none'}
            strokeWidth={1.6}
          />
        </button>

        <div className="absolute inset-x-3 bottom-3 opacity-100 sm:opacity-0 sm:translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            aria-label={`Quick add ${product.name} size M to bag`}
            className="flex w-full items-center justify-center gap-1.5 border border-[#69504A] bg-[#69504A]/95 px-4 py-2.5 text-sm tracking-[0.14em] uppercase text-[#FAF4F2] transition-colors duration-150 hover:bg-[#4F3A35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF4F2] whitespace-nowrap"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            <span>Quick Add · M</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 text-center">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#69504A]">
            <span>{product.category}</span>
            {product.readyToShip && (
              <>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>Ready to Ship</span>
              </>
            )}
          </p>
          <h3 className="mt-1.5 text-lg sm:text-xl font-medium tracking-[0.04em] text-[#3A2723]">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="hover:text-[#69504A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69504A]"
            >
              {product.name}
            </button>
          </h3>
          <p className="mt-0.5 text-sm italic text-[#69504A]">{product.subtitle}</p>
        </div>

        <div className="mt-3.5 flex items-baseline justify-center gap-2.5 tabular-lining">
          <span className="text-base sm:text-lg font-semibold text-[#3A2723]">
            {formatPrice(product.priceInr, currency)}
          </span>
          {product.compareAtInr && (
            <span className="text-sm text-[#7C615A] line-through">
              {formatPrice(product.compareAtInr, currency)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
