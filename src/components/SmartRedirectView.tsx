import { useState } from 'react';
import { FOODLOOP_IMAGES, REDIRECT_DESTINATIONS } from '../data/foodloopData';
import { ActiveOrderState, RedirectDestination } from '../types';
import { ResilientImage } from './ResilientImage';

interface SmartRedirectViewProps {
  activeOrder: ActiveOrderState;
  searchQuery: string;
  onConfirmRedirect: (destination: RedirectDestination) => void;
  onBackToDashboard: () => void;
}

export function SmartRedirectView({
  activeOrder,
  searchQuery,
  onConfirmRedirect,
  onBackToDashboard,
}: SmartRedirectViewProps) {
  const [selectedId, setSelectedId] = useState<RedirectDestination['id']>(
    activeOrder.redirectedTo?.id || 'friend'
  );
  const [confirmedDest, setConfirmedDest] = useState<RedirectDestination | null>(
    activeOrder.redirectedTo
  );

  const selectedDestination =
    REDIRECT_DESTINATIONS.find((d) => d.id === selectedId) || REDIRECT_DESTINATIONS[0];

  const filteredDestinations = REDIRECT_DESTINATIONS.filter((d) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      d.title.toLowerCase().includes(q) ||
      d.categoryLabel.toLowerCase().includes(q) ||
      d.detailLine.toLowerCase().includes(q)
    );
  });

  const handleConfirm = () => {
    setConfirmedDest(selectedDestination);
    onConfirmRedirect(selectedDestination);
  };

  return (
    <div className="p-gutter-lg flex flex-col gap-gutter-lg">
      {/* Title & Live Order Pill */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">
              Freshness Eligible • {activeOrder.freshnessPercent}%
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
              Order {activeOrder.orderId} • {activeOrder.itemsSummary}
            </span>
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Smart Delivery Redirection Engine
          </h1>
        </div>

        <div className="flex items-center gap-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5">
          <ResilientImage
            src={FOODLOOP_IMAGES.avatarCourier}
            alt={activeOrder.courierName}
            className="w-9 h-9 rounded-full object-cover"
            fallbackLabel="MV"
            fallbackIcon="person"
          />
          <div>
            <p className="font-label text-label-md text-light-on-surface">
              Courier: {activeOrder.courierName}
            </p>
            <p className="font-body text-body-sm text-light-secondary tabular-nums">
              {activeOrder.etaMinutes} min away • Redirection Approved
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Interactive Workspace */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Interactive Smart Map Visualization */}
        <div className="lg:col-span-7 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface">
                Live Route &amp; Alternative Destinations
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Click any destination pin or card to preview the glowing detour route.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-primary font-label text-label-sm">
              Route: {selectedDestination.etaLabel}
            </span>
          </div>

          <div className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-background">
            <svg
              viewBox="0 0 680 420"
              className="w-full h-80 lg:h-[420px]"
              role="img"
              aria-label="Interactive smart delivery redirection map"
            >
              <rect width="680" height="420" fill="#F8F7F1" />
              <path
                d="M0 80 H680 M0 170 H680 M0 260 H680 M0 350 H680 M110 0 V420 M240 0 V420 M380 0 V420 M520 0 V420"
                stroke="#EAF4EC"
                strokeWidth="3"
              />
              <path
                d="M40 30 Q340 120 640 50"
                fill="none"
                stroke="#DFECE2"
                strokeWidth="10"
                strokeLinecap="round"
              />

              {/* Original Dashed Route */}
              <path
                d="M110 310 Q240 240 310 115"
                fill="none"
                stroke="#C7D1CA"
                strokeWidth="3"
                strokeDasharray="7 7"
              />

              {/* Active Glowing Redirect Route */}
              <path
                d={selectedDestination.routePath}
                fill="none"
                stroke="#064E3B"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.22"
              />
              <path
                d={selectedDestination.routePath}
                fill="none"
                stroke="#064E3B"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d={selectedDestination.routePath}
                fill="none"
                stroke="#B9F56B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="8 6"
              />

              {/* Kitchen Origin */}
              <circle cx="110" cy="310" r="10" fill="#0B6B50" />
              <text
                x="72"
                y="335"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="600"
                fill="#404944"
              >
                Green Bowl Kitchen
              </text>

              {/* Courier Live Position */}
              <circle cx="210" cy="250" r="16" fill="#064E3B" opacity="0.18" />
              <circle cx="210" cy="250" r="10" fill="#064E3B" />
              <circle cx="210" cy="250" r="4.5" fill="#B9F56B" />
              <text
                x="165"
                y="280"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="700"
                fill="#064E3B"
              >
                Marcus V. (Live)
              </text>

              {/* Original Customer Address */}
              <circle cx="310" cy="115" r="9" fill="#BA1A1A" />
              <text
                x="255"
                y="96"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="600"
                fill="#BA1A1A"
              >
                Original (Away)
              </text>

              {/* Alternative Pins */}
              {REDIRECT_DESTINATIONS.map((dest) => {
                const isSelected = dest.id === selectedId;
                return (
                  <g
                    key={dest.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedId(dest.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${dest.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(dest.id);
                      }
                    }}
                  >
                    <circle
                      cx={dest.pinCoords.x}
                      cy={dest.pinCoords.y}
                      r={isSelected ? 13 : 11}
                      fill={isSelected ? '#B9F56B' : '#FFFFFF'}
                      stroke={isSelected ? '#064E3B' : dest.pinStroke}
                      strokeWidth={isSelected ? 3 : 2.5}
                    />
                    <text
                      x={dest.pinCoords.textX}
                      y={dest.pinCoords.textY}
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      fontWeight={isSelected ? '700' : '600'}
                      fill={isSelected ? '#064E3B' : '#17231F'}
                    >
                      {dest.pinLabel}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Privacy Notice Overlay */}
            <div className="m-3 px-3.5 py-2 rounded-md bg-light-surface-container-lowest/90 backdrop-blur-md border border-light-outline-variant flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[18px] text-light-primary shrink-0"
                aria-hidden="true"
              >
                shield
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Customer consent required • Private home addresses are never shared with unrelated
                recipients.
              </span>
            </div>
          </div>
        </div>

        {/* Right: Eligibility Checks & Destination Selection */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          {/* Eligibility Matrix */}
          <article className="rounded-xl bg-light-surface-container border border-light-outline-variant p-gutter-lg">
            <h2 className="font-title text-title-md text-light-on-surface mb-3">
              Redirection Eligibility Checks
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-md bg-light-surface-container-lowest p-2.5 flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[18px] text-light-secondary"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-label text-label-sm text-light-on-surface">
                  Freshness: {activeOrder.freshnessPercent}% Hot
                </span>
              </div>
              <div className="rounded-md bg-light-surface-container-lowest p-2.5 flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[18px] text-light-secondary"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-label text-label-sm text-light-on-surface">
                  Courier: Approved
                </span>
              </div>
              <div className="rounded-md bg-light-surface-container-lowest p-2.5 flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[18px] text-light-secondary"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-label text-label-sm text-light-on-surface">
                  Kitchen: Approved
                </span>
              </div>
              <div className="rounded-md bg-light-surface-container-lowest p-2.5 flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[18px] text-light-secondary"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-label text-label-sm text-light-on-surface">
                  Seal: Tamper-Proof
                </span>
              </div>
            </div>
          </article>

          {/* Selectable Alternative Destinations */}
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-3">
            <h2 className="font-title text-title-md text-light-on-surface">
              Choose Alternative Destination
            </h2>

            {filteredDestinations.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
                No destination matches &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              filteredDestinations.map((dest) => {
                const active = selectedId === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => setSelectedId(dest.id)}
                    className={`p-3.5 rounded-lg text-left flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'border-2 border-light-primary bg-light-surface-container'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                    }`}
                  >
                    <div>
                      <span className={`font-label text-label-sm ${dest.categoryColorClass}`}>
                        {dest.categoryLabel}
                      </span>
                      <p className="font-title text-title-md text-light-on-surface">{dest.title}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {dest.detailLine}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full font-label text-label-sm tabular-nums shrink-0 ${dest.matchBadgeClass}`}
                    >
                      {dest.matchScore}
                    </span>
                  </button>
                );
              })
            )}

            {confirmedDest && (
              <div className="rounded-lg bg-light-primary text-light-on-primary p-4 flex items-start gap-3">
                <span className="material-symbols-outlined text-accent" aria-hidden="true">
                  check_circle
                </span>
                <div className="flex-1">
                  <p className="font-label text-label-md text-accent">Redirection Confirmed!</p>
                  <p className="font-body text-body-sm text-light-surface-container-high mt-0.5">
                    Order {activeOrder.orderId} is now en route to {confirmedDest.shortName}. Live
                    tracking updated.
                  </p>
                  <button
                    type="button"
                    onClick={onBackToDashboard}
                    className="mt-2 font-label text-label-sm text-accent hover:underline cursor-pointer"
                  >
                    Return to Dashboard →
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleConfirm}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors mt-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                alt_route
              </span>
              <span>Confirm Order Redirection</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
