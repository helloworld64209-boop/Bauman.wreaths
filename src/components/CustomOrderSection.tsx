import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { GARAGE_DETAILS, PICKUP_WINDOWS } from '../data/catalog';
import { CustomRequest } from '../types';

interface CustomOrderSectionProps {
  onSaveRequest: (req: Omit<CustomRequest, 'id' | 'createdAt'>) => CustomRequest;
  preselectedType?: string;
}

export function CustomOrderSection({
  onSaveRequest,
  preselectedType = 'Wreath',
}: CustomOrderSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [pieceType, setPieceType] = useState(preselectedType);
  const [sizeNote, setSizeNote] = useState('24-inch door wreath');
  const [ribbonNote, setRibbonNote] = useState('Forest green velvet');
  const [yardItems, setYardItems] = useState('');
  const [pickupWindow, setPickupWindow] = useState(PICKUP_WINDOWS[0]);
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<CustomRequest | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Please add your name.');
      return;
    }
    if (!contact.trim()) {
      setError('Please include a phone number or email so I can reply.');
      return;
    }
    setError('');
    const saved = onSaveRequest({
      name: name.trim(),
      contact: contact.trim(),
      pieceType,
      sizeNote: sizeNote.trim(),
      ribbonNote: ribbonNote.trim(),
      yardItems: yardItems.trim() || undefined,
      pickupWindow,
      details: details.trim(),
    });
    setSubmitted(saved);
    setName('');
    setContact('');
    setYardItems('');
    setDetails('');
  };

  return (
    <section
      id="custom"
      className="py-16 sm:py-24 border-t border-[#E2DFD7]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Pickup Info & Hours */}
        <div id="pickup" className="lg:col-span-5 scroll-mt-24">
          <p className="text-xs font-medium text-[#5A625C] tracking-wide mb-3">
            Local Garage Pickup
          </p>
          <h2 className="font-display text-3xl sm:text-[34px] leading-tight text-[#1F2421]">
            Made to order, picked up right in the driveway.
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5A625C]">
            Everything I make starts with stems, blooms, berries, and branches hand-procured from my own backyard as the seasons turn. Whether it&apos;s spring blossoms, summer herbs, fall grasses, or winter evergreens — bring clippings from your own yard and I&apos;ll happily weave them right into your custom piece.
          </p>

          <div className="mt-8 pt-6 border-t border-[#E2DFD7] space-y-5 text-sm">
            <div>
              <p className="font-semibold text-[#1F2421] mb-1">Year-Round Garage Hours</p>
              <p className="text-xs text-[#5A625C] mb-2">{GARAGE_DETAILS.seasonNote}</p>
              <dl className="space-y-1.5">
                {GARAGE_DETAILS.hours.map((entry) => (
                  <div
                    key={entry.day}
                    className="flex items-center justify-between text-[#5A625C] tabular-nums"
                  >
                    <dt>{entry.day}</dt>
                    <dd className="text-[#1F2421] font-medium">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="pt-5 border-t border-[#E2DFD7] space-y-1">
              <p className="font-semibold text-[#1F2421]">Pickup Location</p>
              <p className="text-[#5A625C]">{GARAGE_DETAILS.neighborhoodLabel}</p>
              <p className="text-[#5A625C]">{GARAGE_DETAILS.addressDisplay}</p>
              <p className="text-[#5A625C] tabular-nums pt-1">
                {GARAGE_DETAILS.phoneDisplay}
                <span className="mx-2" aria-hidden="true">·</span>
                Cash, check, or Venmo at pickup
              </p>
            </div>
          </div>
        </div>

        {/* Right: Custom Request Form */}
        <div className="lg:col-span-7 bg-white border border-[#E2DFD7] rounded-xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-6 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#234232] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-2xl text-[#1F2421]">
                    Request received
                  </h3>
                  <p className="text-sm text-[#5A625C] mt-1.5 leading-relaxed">
                    Thank you, {submitted.name}. I noted your custom{' '}
                    <span className="font-medium text-[#1F2421]">{submitted.pieceType.toLowerCase()}</span>{' '}
                    request ({submitted.id}) and will follow up at {submitted.contact} with pricing and exact pickup timing.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2DFD7] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5A625C]">
                <p>
                  <span className="font-semibold text-[#1F2421]">Size / Scope:</span>{' '}
                  {submitted.sizeNote || 'To be discussed'}
                </p>
                <p>
                  <span className="font-semibold text-[#1F2421]">Ribbon:</span>{' '}
                  {submitted.ribbonNote || 'No preference'}
                </p>
                {submitted.yardItems && (
                  <p className="sm:col-span-2">
                    <span className="font-semibold text-[#1F2421]">From your yard:</span>{' '}
                    {submitted.yardItems}
                  </p>
                )}
                <p className="sm:col-span-2">
                  <span className="font-semibold text-[#1F2421]">Preferred Pickup:</span>{' '}
                  {submitted.pickupWindow}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="mt-2 px-4 py-2 text-sm font-medium text-[#1F2421] bg-[#F8F7F4] border border-[#E2DFD7] hover:bg-[#EFEDE7] rounded-md transition-colors cursor-pointer"
              >
                Send Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h3 className="font-display text-2xl text-[#1F2421]">
                  Request a Custom Piece
                </h3>
                <p className="text-sm text-[#5A625C] mt-1">
                  Matching porch pots, urn refills, custom sizes — or weave in clippings from your own yard.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="custom-name" className="block text-xs font-medium text-[#1F2421] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="custom-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Claire Bennett"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DFD7] rounded-md text-[#1F2421] focus:bg-white focus:border-[#234232] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="custom-contact" className="block text-xs font-medium text-[#1F2421] mb-1.5">
                    Phone or Email
                  </label>
                  <input
                    id="custom-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="(XXX) XXX - XXXX"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DFD7] rounded-md text-[#1F2421] focus:bg-white focus:border-[#234232] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#1F2421] mb-2">
                  What can I make for you?
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Wreath', 'Centerpiece', 'Outdoor Pots', 'Urn Refill', 'Matching Set'].map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPieceType(type)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                          pieceType === type
                            ? 'bg-[#234232] border-[#234232] text-white'
                            : 'bg-[#F8F7F4] border-[#E2DFD7] text-[#5A625C] hover:text-[#1F2421]'
                        }`}
                      >
                        {type}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="custom-size" className="block text-xs font-medium text-[#1F2421] mb-1.5">
                    Rough Size or Pot Diameter
                  </label>
                  <input
                    id="custom-size"
                    type="text"
                    value={sizeNote}
                    onChange={(e) => setSizeNote(e.target.value)}
                    placeholder="e.g. 28-inch wreath or 14-inch urn"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DFD7] rounded-md text-[#1F2421] focus:bg-white focus:border-[#234232] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="custom-ribbon" className="block text-xs font-medium text-[#1F2421] mb-1.5">
                    Ribbon or Color Notes
                  </label>
                  <input
                    id="custom-ribbon"
                    type="text"
                    value={ribbonNote}
                    onChange={(e) => setRibbonNote(e.target.value)}
                    placeholder="e.g. Burgundy velvet, no berries"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DFD7] rounded-md text-[#1F2421] focus:bg-white focus:border-[#234232] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="custom-yard" className="block text-xs font-medium text-[#1F2421] mb-1.5">
                  Including anything from your own yard? (optional)
                </label>
                <input
                  id="custom-yard"
                  type="text"
                  value={yardItems}
                  onChange={(e) => setYardItems(e.target.value)}
                  placeholder="e.g. Branches, dried hydrangeas, garden herbs, berries, or pinecones"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DFD7] rounded-md text-[#1F2421] focus:bg-white focus:border-[#234232] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="custom-window" className="block text-xs font-medium text-[#1F2421] mb-1.5">
                  Desired Pickup Weekend
                </label>
                <select
                  id="custom-window"
                  value={pickupWindow}
                  onChange={(e) => setPickupWindow(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DFD7] rounded-md text-[#1F2421] focus:bg-white focus:border-[#234232] focus:outline-none"
                >
                  {PICKUP_WINDOWS.map((win) => (
                    <option key={win} value={win}>
                      {win}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="custom-details" className="block text-xs font-medium text-[#1F2421] mb-1.5">
                  Additional Details
                </label>
                <textarea
                  id="custom-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell me about your front door color, table length, or whether you'll be dropping off your own planters..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DFD7] rounded-md text-[#1F2421] focus:bg-white focus:border-[#234232] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#8B2E2E]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium text-white bg-[#234232] hover:bg-[#193124] rounded-md transition-colors cursor-pointer"
              >
                Send Custom Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
