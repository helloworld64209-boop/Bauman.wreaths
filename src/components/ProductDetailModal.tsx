import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    optionLabel: string,
    unitPrice: number,
    ribbon?: string,
    quantity?: number,
    yardNote?: string
  ) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string>('');
  const [selectedRibbon, setSelectedRibbon] = useState<string>('');
  const [yardNote, setYardNote] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedOptionId(product.options[0]?.id ?? '');
      setSelectedRibbon(product.ribbonChoices?.[0] ?? '');
      setYardNote('');
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeOption =
    product.options.find((opt) => opt.id === selectedOptionId) ?? product.options[0];

  const handleAdd = () => {
    onAddToCart(
      product,
      activeOption.label,
      activeOption.price,
      product.ribbonChoices ? selectedRibbon : undefined,
      quantity,
      yardNote.trim() || undefined
    );
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 450);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2421]/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F8F7F4] rounded-xl border border-[#E2DFD7] grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#F8F7F4]/90 border border-[#E2DFD7] text-[#1F2421] hover:bg-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Left: Product Image */}
        <div className="bg-[#EFEDE7] aspect-[4/3] md:aspect-auto md:h-full overflow-hidden">
          <ResilientImage
            src={product.image}
            alt={product.imageAlt}
            fallbackTitle={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <p className="text-xs font-medium text-[#5A625C] tracking-wide mb-1.5">
              {product.categoryLabel}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {product.availabilityNote}
            </p>
            <h2
              id="product-modal-title"
              className="font-display text-2xl sm:text-[28px] leading-tight text-[#1F2421]"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-semibold text-[#1F2421] tabular-nums">
              ${(activeOption.price * quantity).toFixed(0)}
              {quantity > 1 && (
                <span className="text-sm font-normal text-[#5A625C] ml-2">
                  (${activeOption.price} each)
                </span>
              )}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#5A625C]">
            {product.description}
          </p>

          {/* Size / Format selector */}
          <div className="pt-4 border-t border-[#E2DFD7]">
            <label className="block text-xs font-semibold text-[#1F2421] mb-2.5">
              Select Size
            </label>
            <div className="flex flex-col gap-2">
              {product.options.map((opt) => {
                const isSelected = opt.id === activeOption.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedOptionId(opt.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-md border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#234232] bg-white text-[#1F2421]'
                        : 'border-[#E2DFD7] bg-transparent text-[#5A625C] hover:border-[#C5C0B5] hover:text-[#1F2421]'
                    }`}
                  >
                    <span>
                      <span className="block text-sm font-medium text-[#1F2421]">
                        {opt.label}
                      </span>
                      <span className="block text-xs text-[#5A625C]">
                        {opt.dimensions}
                      </span>
                    </span>
                    <span className="text-sm font-semibold text-[#1F2421] tabular-nums shrink-0 ml-4">
                      ${opt.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Ribbon Selector */}
          {product.ribbonChoices && product.ribbonChoices.length > 0 && (
            <div>
              <label
                htmlFor="ribbon-select"
                className="block text-xs font-semibold text-[#1F2421] mb-2"
              >
                Ribbon Finish
              </label>
              <select
                id="ribbon-select"
                value={selectedRibbon}
                onChange={(e) => setSelectedRibbon(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2DFD7] rounded-md text-[#1F2421] focus:border-[#234232] focus:outline-none"
              >
                {product.ribbonChoices.map((ribbon) => (
                  <option key={ribbon} value={ribbon}>
                    {ribbon}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Optional Customer Yard Addition */}
          <div>
            <label
              htmlFor="yard-note-input"
              className="block text-xs font-semibold text-[#1F2421] mb-1.5"
            >
              Include something from your own yard? (optional)
            </label>
            <input
              id="yard-note-input"
              type="text"
              value={yardNote}
              onChange={(e) => setYardNote(e.target.value)}
              placeholder="e.g. Branches, dried blooms, garden herbs, or pinecones I'll drop off"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2DFD7] rounded-md text-[#1F2421] focus:border-[#234232] focus:outline-none"
            />
          </div>

          {/* Materials & Care */}
          <div className="pt-4 border-t border-[#E2DFD7] text-xs text-[#5A625C] space-y-2">
            <p>
              <span className="font-semibold text-[#1F2421]">From my backyard:</span>{' '}
              {product.materials.join(' · ')}
            </p>
            <p>
              <span className="font-semibold text-[#1F2421]">Care tip:</span>{' '}
              {product.careTip}
            </p>
          </div>

          {/* Quantity + Primary Add CTA */}
          <div className="mt-auto pt-2 flex items-center gap-3">
            <div className="inline-flex items-center border border-[#E2DFD7] bg-white rounded-md">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-11 flex items-center justify-center text-[#1F2421] hover:bg-[#EFEDE7] rounded-l-md transition-colors cursor-pointer"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-medium text-[#1F2421] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-11 flex items-center justify-center text-[#1F2421] hover:bg-[#EFEDE7] rounded-r-md transition-colors cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 h-11 inline-flex items-center justify-center gap-2 px-5 text-sm font-medium text-white bg-[#234232] hover:bg-[#193124] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Added to Bag
                </>
              ) : (
                `Add to Bag · $${activeOption.price * quantity}`
              )}
            </button>
          </div>
          <p className="text-xs text-[#5A625C]">
            No card needed today — pay cash, check, or Venmo at garage pickup.
          </p>
        </div>
      </div>
    </div>
  );
}
