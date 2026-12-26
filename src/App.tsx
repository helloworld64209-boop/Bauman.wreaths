import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CRAFT_STEPS,
  GARAGE_DETAILS,
  HERO_IMAGE,
  PRODUCTS,
  SEASONAL_ROTATION,
} from './data/catalog';
import {
  CartItem,
  CustomRequest,
  PickupOrder,
  Product,
  ProductCategory,
} from './types';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { BotanicalSprig } from './components/BotanicalMark';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PickupBagDrawer } from './components/PickupBagDrawer';
import { CustomOrderSection } from './components/CustomOrderSection';

type FilterTab = 'all' | ProductCategory;

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Decor' },
  { id: 'wreaths', label: 'Wreaths' },
  { id: 'centerpieces', label: 'Centerpieces' },
  { id: 'pots', label: 'Outdoor Pots' },
];

const CART_STORAGE_KEY = 'bauman_wreaths_bag_v1';
const ORDERS_STORAGE_KEY = 'bauman_wreaths_orders_v1';
const REQUESTS_STORAGE_KEY = 'bauman_wreaths_requests_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [lastOrder, setLastOrder] = useState<PickupOrder | null>(null);
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return PRODUCTS;
    return PRODUCTS.filter((product) => product.category === activeFilter);
  }, [activeFilter]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (
    product: Product,
    optionLabel: string,
    unitPrice: number,
    ribbon?: string,
    quantity = 1,
    yardNote?: string
  ) => {
    setLastOrder(null);
    const key = `${product.id}__${optionLabel}__${ribbon ?? 'none'}__${yardNote ?? 'none'}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          categoryLabel: product.categoryLabel,
          image: product.image,
          optionLabel,
          ribbon,
          yardNote,
          unitPrice,
          quantity,
        },
      ];
    });
  };

  const handleQuickAdd = (product: Product) => {
    const defaultOpt = product.options[0];
    const defaultRibbon = product.ribbonChoices?.[0];
    handleAddToCart(product, defaultOpt.label, defaultOpt.price, defaultRibbon, 1);
    setQuickAddedId(product.id);
    window.setTimeout(() => {
      setQuickAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSubmitOrder = (
    details: Omit<PickupOrder, 'orderNumber' | 'createdAt' | 'items' | 'subtotal'>
  ): PickupOrder => {
    const existingOrders = readStorage<PickupOrder[]>(ORDERS_STORAGE_KEY, []);
    const nextNumber = 1041 + existingOrders.length;
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const order: PickupOrder = {
      ...details,
      orderNumber: `#BW-${nextNumber}`,
      createdAt: new Date().toISOString(),
      items: cart,
      subtotal,
    };
    try {
      window.localStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify([order, ...existingOrders])
      );
    } catch {
      // Ignore storage quota issues
    }
    setCart([]);
    setLastOrder(order);
    return order;
  };

  const handleSaveCustomRequest = (
    req: Omit<CustomRequest, 'id' | 'createdAt'>
  ): CustomRequest => {
    const existing = readStorage<CustomRequest[]>(REQUESTS_STORAGE_KEY, []);
    const created: CustomRequest = {
      ...req,
      id: `CR-${201 + existing.length}`,
      createdAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(
        REQUESTS_STORAGE_KEY,
        JSON.stringify([created, ...existing])
      );
    } catch {
      // Ignore storage quota issues
    }
    return created;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1F2421]">
      <Header
        cartCount={cartCount}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-5 flex flex-col justify-center py-2">
                <p className="text-xs font-medium text-[#5A625C] tracking-wide mb-4">
                  Haddonfield, NJ
                  <span className="mx-2" aria-hidden="true">·</span>
                  Year-Round Backyard Greens
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.08] tracking-tight text-[#1F2421]">
                  Seasonal wreaths, made in my garage.
                </h1>
                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#5A625C] max-w-[46ch]">
                  Hand-wired wreaths, table centerpieces, and outdoor pots that change with the seasons — hand-procured year-round from my own backyard. Have greenery or blooms from your yard? Bring them by and I&apos;ll weave them right in.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#shop"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#234232] hover:bg-[#193124] rounded-md transition-colors whitespace-nowrap"
                  >
                    Shop the Collection
                  </a>
                  <a
                    href="#custom"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2421] hover:text-[#234232] underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    Request a custom piece
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Documentary Garage Workshop Photo */}
              <div className="lg:col-span-7">
                <div className="aspect-[4/3] lg:h-full w-full rounded-xl overflow-hidden bg-[#EFEDE7]">
                  <ResilientImage
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    fallbackTitle="Bauman Wreaths Garage Workshop"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Quiet full-width horizontal trust row below hero split */}
            <div className="mt-10 pt-6 border-t border-[#E2DFD7] grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8 text-sm">
              <div>
                <p className="font-semibold text-[#1F2421]">Hand-procured year-round</p>
                <p className="text-[#5A625C] text-xs mt-0.5">
                  Whatever is growing in my backyard each season
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#1F2421]">Pieces rotate with the seasons</p>
                <p className="text-[#5A625C] text-xs mt-0.5">
                  Spring blooms, summer herbs, fall grasses &amp; winter greens
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#1F2421]">Add from your own yard</p>
                <p className="text-[#5A625C] text-xs mt-0.5">
                  Drop off your clippings or branches and I&apos;ll include them
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection Grid */}
        <section id="shop" className="py-14 sm:py-20 border-t border-[#E2DFD7] scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-medium text-[#5A625C] tracking-wide mb-2">
                  Current Seasonal Rotation
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  Winter
                </p>
                <h2 className="font-display text-3xl sm:text-[36px] leading-tight text-[#1F2421]">
                  What&apos;s on my workbench now
                </h2>
              </div>

              {/* Interactive filter segmented buttons */}
              <div
                role="tablist"
                aria-label="Filter decor by category"
                className="inline-flex items-center gap-1 p-1 bg-[#EFEDE7] rounded-lg self-start sm:self-auto overflow-x-auto max-w-full"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#1F2421] shadow-[0_1px_2px_rgba(31,36,33,0.06)]'
                          : 'text-[#5A625C] hover:text-[#1F2421]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Column Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {filteredProducts.map((product) => {
                const isJustAdded = quickAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col bg-white rounded-xl border border-[#E2DFD7] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="block w-full aspect-[4/3] bg-[#EFEDE7] overflow-hidden text-left cursor-pointer"
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>

                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-xs text-[#5A625C] mb-1">
                        {product.categoryLabel}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        {product.availabilityNote}
                      </p>

                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="text-left cursor-pointer"
                      >
                        <h3 className="text-base font-semibold text-[#1F2421] group-hover:text-[#234232] transition-colors">
                          {product.name}
                        </h3>
                      </button>

                      <p className="text-sm text-[#5A625C] mt-1.5 leading-relaxed">
                        {product.summary}
                      </p>

                      <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                        <span className="text-[15px] font-semibold text-[#1F2421] tabular-nums">
                          From ${product.basePrice}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="px-3 py-1.5 text-xs font-medium text-[#1F2421] hover:bg-[#EFEDE7] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Options
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product)}
                            className={`inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                              isJustAdded
                                ? 'bg-[#E9EFEA] text-[#234232]'
                                : 'bg-[#234232] text-white hover:bg-[#193124]'
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                Added
                              </>
                            ) : (
                              'Quick Add'
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Typographic Custom Order Card (completes balanced 3x2 grid on All Decor & Centerpieces) */}
              {(activeFilter === 'all' || activeFilter === 'centerpieces') && (
                <article className="flex flex-col justify-between bg-[#EFEDE7] rounded-xl border border-[#E2DFD7] p-7">
                  <div>
                    <BotanicalSprig className="w-11 h-11 text-[#234232] mb-5" />
                    <p className="text-xs text-[#5A625C] mb-1.5">
                      Custom Garage Order
                    </p>
                    <h3 className="font-display text-2xl leading-snug text-[#1F2421]">
                      {activeFilter === 'centerpieces'
                        ? 'Want greens from your own yard?'
                        : 'Have something from your yard?'}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A625C]">
                      {activeFilter === 'centerpieces'
                        ? 'Bring favorite pine sprigs, berries, or herbs from your own backyard and I will build a centerpiece around them.'
                        : 'Drop off clippings, pinecones, or branches from your own yard — or your empty porch urns — and I will weave them right into your piece.'}
                    </p>
                  </div>

                  <div className="pt-8">
                    <a
                      href="#custom"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#234232] hover:text-[#193124] underline underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      Request a custom piece
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* Section 3: Our Garage Story & Claim-to-Proof Neighbor Quote */}
        <section id="story" className="py-16 sm:py-24 border-t border-[#E2DFD7] scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#5A625C] tracking-wide mb-3">
                  My Garage
                </p>
                <h2 className="font-display text-3xl sm:text-[36px] leading-tight text-[#1F2421]">
                  Started on a folding table, open every season.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#5A625C]">
                  Year-round, I keep my north garage bay set up as a neighborhood workbench — walking my own backyard with pruning shears to gather whatever is in season, from spring branches and summer garden herbs to fall grasses and winter evergreens. Anytime you have a special tree, shrub, or bloom in your own yard, bring a handful of clippings by and I&apos;ll weave them into your piece.
                </p>

                {/* Attributable Neighbor Testimonial adjacent to claim */}
                <figure className="mt-8 pt-6 border-t border-[#E2DFD7]">
                  <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#1F2421]">
                    &ldquo;We grab a new wreath every time the seasons turn — dried hydrangeas from her garden in late summer, and fresh balsam and birch pots in winter. It always feels like home.&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-xs text-[#5A625C]">
                    <span className="font-semibold text-[#1F2421]">Diane Kowalski</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    Haddonfield neighbor, year-round customer
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#E2DFD7] border-t border-b border-[#E2DFD7]">
                {CRAFT_STEPS.map((step) => (
                  <div
                    key={step.numeral}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-2 font-display text-xl text-[#234232] tabular-nums">
                      {step.numeral}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-base font-semibold text-[#1F2421]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5A625C]">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean 4-season backyard rotation row */}
            <div className="mt-14 pt-8 border-t border-[#E2DFD7]">
              <p className="text-xs font-medium text-[#5A625C] tracking-wide mb-6">
                How my pieces change with the seasons
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                {SEASONAL_ROTATION.map((entry) => (
                  <div key={entry.season} className="space-y-1.5">
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-display text-lg text-[#1F2421]">
                        {entry.season}
                      </h3>
                      <span className="text-xs text-[#5A625C]">
                        {entry.months}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#5A625C]">
                      {entry.greens}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Custom Orders & Local Pickup Details */}
        <CustomOrderSection onSaveRequest={handleSaveCustomRequest} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2DFD7] py-10 bg-[#F8F7F4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-semibold text-[#1F2421]">
              Bauman Wreaths
            </p>
            <p className="text-xs text-[#5A625C] mt-1">
              Seasonal wreaths, centerpieces &amp; outdoor pots · {GARAGE_DETAILS.seasonNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5A625C]">
            <a href="#shop" className="hover:text-[#1F2421] transition-colors">
              Shop
            </a>
            <a href="#story" className="hover:text-[#1F2421] transition-colors">
              My Garage
            </a>
            <a href="#custom" className="hover:text-[#1F2421] transition-colors">
              Custom Orders
            </a>
            <a href="#pickup" className="hover:text-[#1F2421] transition-colors">
              Pickup Info
            </a>
            <span className="text-[#5A625C] font-normal">
              © {new Date().getFullYear()} Bauman Wreaths
            </span>
          </div>
        </div>
      </footer>

      {/* Product Detail Contiguous Purchase Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Pickup Bag Drawer */}
      <PickupBagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onSubmitOrder={handleSubmitOrder}
        lastOrder={lastOrder}
        onClearLastOrder={() => setLastOrder(null)}
      />
    </div>
  );
}
