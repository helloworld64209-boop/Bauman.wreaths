import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Trash2, X } from 'lucide-react';
import { CartItem, PickupOrder } from '../types';
import { GARAGE_DETAILS, PICKUP_WINDOWS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface PickupBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onSubmitOrder: (order: Omit<PickupOrder, 'orderNumber' | 'createdAt' | 'items' | 'subtotal'>) => PickupOrder;
  lastOrder: PickupOrder | null;
  onClearLastOrder: () => void;
}

export function PickupBagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onSubmitOrder,
  lastOrder,
  onClearLastOrder,
}: PickupBagDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupWindow, setPickupWindow] = useState(PICKUP_WINDOWS[0]);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'check' | 'venmo'>('cash');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!customerName.trim()) {
      setError('Please enter your name so I can label your pieces.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      setError('Please include a phone number so I can text you pickup confirmation.');
      return;
    }
    setError('');
    onSubmitOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      pickupWindow,
      paymentMethod,
      notes: notes.trim(),
    });
    setCustomerName('');
    setPhone('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2421]/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Pickup bag"
    >
      <aside
        className="w-full max-w-md bg-[#F8F7F4] h-full border-l border-[#E2DFD7] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer header */}
        <div className="px-6 py-5 border-b border-[#E2DFD7] flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl text-[#1F2421]">
              {lastOrder ? 'Reservation Saved' : 'Pickup Bag'}
            </h2>
            {!lastOrder && (
              <p className="text-xs text-[#5A625C] mt-0.5 tabular-nums">
                {itemCount} {itemCount === 1 ? 'item' : 'items'} · Pay at garage pickup
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pickup bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#1F2421] hover:bg-[#EFEDE7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {lastOrder ? (
            <div className="space-y-5">
              <div className="p-5 bg-white rounded-lg border border-[#E2DFD7] space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#234232] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#1F2421]">
                      Order {lastOrder.orderNumber} Confirmed
                    </p>
                    <p className="text-xs text-[#5A625C] mt-1 leading-relaxed">
                      I&apos;ve held your reservation locally on this device for{' '}
                      <span className="font-medium text-[#1F2421]">{lastOrder.customerName}</span>.
                      Expect a quick text from me at {lastOrder.phone} before your pickup window.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2DFD7] text-xs space-y-1.5 text-[#5A625C]">
                  <p>
                    <span className="font-semibold text-[#1F2421]">Window:</span>{' '}
                    {lastOrder.pickupWindow}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1F2421]">Location:</span>{' '}
                    {GARAGE_DETAILS.addressDisplay}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1F2421]">Payment at pickup:</span>{' '}
                    <span className="capitalize">{lastOrder.paymentMethod}</span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1F2421]">Reserved Pieces</p>
                <div className="divide-y divide-[#E2DFD7] border-y border-[#E2DFD7]">
                  {lastOrder.items.map((item) => (
                    <div
                      key={item.key}
                      className="py-3 flex items-baseline justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[#1F2421]">
                          {item.quantity} × {item.name}
                        </p>
                        <p className="text-xs text-[#5A625C]">
                          {item.optionLabel}
                          {item.ribbon ? ` · ${item.ribbon}` : ''}
                        </p>
                        {item.yardNote && (
                          <p className="text-xs text-[#234232] mt-0.5">
                            Your yard: {item.yardNote}
                          </p>
                        )}
                      </div>
                      <span className="font-medium text-[#1F2421] tabular-nums shrink-0">
                        ${item.unitPrice * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-2 text-sm font-semibold text-[#1F2421]">
                  <span>Total Due at Pickup</span>
                  <span className="tabular-nums">${lastOrder.subtotal}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClearLastOrder();
                  onClose();
                }}
                className="w-full py-2.5 px-4 text-sm font-medium text-[#1F2421] bg-white border border-[#E2DFD7] hover:bg-[#EFEDE7] rounded-md transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-display text-lg text-[#1F2421]">Your pickup bag is empty</p>
              <p className="text-sm text-[#5A625C] mt-2 max-w-xs leading-relaxed">
                Browse my seasonal wreaths, table centerpieces, and outdoor pots to reserve for driveway pickup.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 text-sm font-medium text-white bg-[#234232] hover:bg-[#193124] rounded-md transition-colors cursor-pointer"
              >
                Shop the Collection
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized list */}
              <ul className="divide-y divide-[#E2DFD7]">
                {items.map((item) => (
                  <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                    <div className="w-20 h-20 rounded-md overflow-hidden bg-[#EFEDE7] shrink-0">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#1F2421] truncate">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#5A625C] hover:text-[#1F2421] p-1 -mr-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5A625C] mt-0.5">
                        {item.optionLabel}
                        {item.ribbon ? ` · ${item.ribbon}` : ''}
                      </p>
                      {item.yardNote && (
                        <p className="text-xs text-[#234232] mt-0.5">
                          Your yard: {item.yardNote}
                        </p>
                      )}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#E2DFD7] bg-white rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-sm text-[#1F2421] hover:bg-[#EFEDE7] rounded-l-md cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-7 text-center text-xs font-medium text-[#1F2421] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-sm text-[#1F2421] hover:bg-[#EFEDE7] rounded-r-md cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-[#1F2421] tabular-nums">
                          ${item.unitPrice * item.quantity}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Reservation Form */}
              <form
                id="pickup-reservation-form"
                onSubmit={handleSubmit}
                className="pt-5 border-t border-[#E2DFD7] space-y-4"
              >
                <p className="text-sm font-semibold text-[#1F2421]">Pickup Details</p>

                <div>
                  <label htmlFor="bag-name" className="block text-xs font-medium text-[#1F2421] mb-1">
                    Full Name
                  </label>
                  <input
                    id="bag-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Sarah Miller"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2DFD7] rounded-md text-[#1F2421] focus:border-[#234232] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="bag-phone" className="block text-xs font-medium text-[#1F2421] mb-1">
                    Mobile Phone (for pickup text)
                  </label>
                  <input
                    id="bag-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(XXX) XXX - XXXX"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2DFD7] rounded-md text-[#1F2421] focus:border-[#234232] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="bag-window" className="block text-xs font-medium text-[#1F2421] mb-1">
                    Preferred Pickup Window
                  </label>
                  <select
                    id="bag-window"
                    value={pickupWindow}
                    onChange={(e) => setPickupWindow(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2DFD7] rounded-md text-[#1F2421] focus:border-[#234232] focus:outline-none"
                  >
                    {PICKUP_WINDOWS.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#1F2421] mb-1.5">
                    Pay at Pickup
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['cash', 'check', 'venmo'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 text-xs font-medium rounded-md border capitalize transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-white border-[#234232] text-[#1F2421]'
                            : 'bg-transparent border-[#E2DFD7] text-[#5A625C] hover:text-[#1F2421]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="bag-notes" className="block text-xs font-medium text-[#1F2421] mb-1">
                    Note for me (optional)
                  </label>
                  <textarea
                    id="bag-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Dropping off branches from my yard, matching pair of porch pots..."
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2DFD7] rounded-md text-[#1F2421] focus:border-[#234232] focus:outline-none resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#8B2E2E]">
                    {error}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky drawer footer when items exist */}
        {!lastOrder && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E2DFD7] bg-white space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5A625C]">Subtotal (pay at pickup)</span>
              <span className="text-base font-semibold text-[#1F2421] tabular-nums">
                ${subtotal}
              </span>
            </div>
            <button
              type="submit"
              form="pickup-reservation-form"
              className="w-full py-3 px-5 text-sm font-medium text-white bg-[#234232] hover:bg-[#193124] rounded-md transition-colors cursor-pointer"
            >
              Reserve for Local Pickup
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
