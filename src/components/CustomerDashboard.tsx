import { useState } from 'react';
import {
  DONATION_RECEIPTS,
  FOODLOOP_IMAGES,
  PAST_ORDERS,
  RESCUE_OPPORTUNITIES,
  RESTAURANTS,
  SAVED_ADDRESSES,
} from '../data/foodloopData';
import {
  ActiveOrderState,
  DashboardSection,
  RestaurantItem,
  UserRole,
} from '../types';
import { ResilientImage } from './ResilientImage';

interface CustomerDashboardProps {
  activeSection: DashboardSection;
  userRole: UserRole;
  userName: string;
  activeOrder: ActiveOrderState;
  searchQuery: string;
  savedKg: number;
  redirectCount: number;
  communityTotal: number;
  points: number;
  onOpenSmartRedirect: () => void;
  onSelectSection: (section: DashboardSection) => void;
  onAddToCart: (restaurant: RestaurantItem) => void;
  onConfirmReschedule: (slotLabel: string) => void;
  onSwitchRole: (role: UserRole) => void;
}

type DietaryFilter = 'all' | 'veg' | 'non-veg' | 'rescue';

const TIME_SLOTS = [
  {
    id: 'slot-1',
    label: 'Today, 1:30 PM – 1:45 PM',
    note: 'Courier Marcus V. available • No extra fee',
    fee: '$0.00',
  },
  {
    id: 'slot-2',
    label: 'Today, 2:15 PM – 2:30 PM',
    note: 'Freshness hold at kitchen • +$1.50 fee',
    fee: '+$1.50',
  },
];

export function CustomerDashboard({
  activeSection,
  userRole,
  userName,
  activeOrder,
  searchQuery,
  savedKg,
  redirectCount,
  communityTotal,
  points,
  onOpenSmartRedirect,
  onSelectSection,
  onAddToCart,
  onConfirmReschedule,
  onSwitchRole,
}: CustomerDashboardProps) {
  const [filter, setFilter] = useState<DietaryFilter>('all');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState('slot-1');
  const [rescheduleConfirmed, setRescheduleConfirmed] = useState(false);
  const [supportMessageSent, setSupportMessageSent] = useState(false);
  const [supportNote, setSupportNote] = useState('');
  const [kitchenPrepStatus, setKitchenPrepStatus] = useState<'ready' | 'hold'>('ready');
  const [detourAccepted, setDetourAccepted] = useState(true);

  const firstName = userName.split(' ')[0] || 'Maya';

  const filteredRestaurants = RESTAURANTS.filter((r) => {
    const matchesFilter = filter === 'all' || r.categories.includes(filter);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.popularDish.toLowerCase().includes(q) ||
      r.meta.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const handleAddClick = (restaurant: RestaurantItem) => {
    onAddToCart(restaurant);
    setAddedIds((prev) => ({ ...prev, [restaurant.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [restaurant.id]: false }));
    }, 1200);
  };

  const handleConfirmSlot = () => {
    const slot = TIME_SLOTS.find((s) => s.id === selectedSlotId) || TIME_SLOTS[0];
    onConfirmReschedule(slot.label);
    setRescheduleConfirmed(true);
  };

  const renderRoleBanner = () => {
    if (userRole === 'Customer') return null;
    return (
      <div className="rounded-xl bg-light-surface-container border border-light-outline-variant p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
            {userRole} Workspace
          </span>
          <h2 className="font-headline text-headline-sm text-light-on-surface mt-2">
            {userRole === 'Restaurant Partner' &&
              'Green Bowl Kitchen — Live Prep & Rescue Slot Controls'}
            {userRole === 'Delivery Partner' &&
              'Marcus Vance — Active Route & Approved Detour Bonus (+$2.40)'}
            {userRole === 'Administrator' &&
              'Downtown Network Operations — 128 Active Rescue Hubs'}
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
            {userRole === 'Restaurant Partner' &&
              'Approve freshness hold windows and route surplus bowls to verified pantries.'}
            {userRole === 'Delivery Partner' &&
              'Accept instant customer redirect requests without waiting at unattended doors.'}
            {userRole === 'Administrator' &&
              'Monitor live redirection compliance, thermal seal checks, and charity receipts.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {userRole === 'Restaurant Partner' && (
            <button
              type="button"
              onClick={() => setKitchenPrepStatus((s) => (s === 'ready' ? 'hold' : 'ready'))}
              className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer"
            >
              {kitchenPrepStatus === 'ready'
                ? 'Kitchen Mode: Freshness Ready'
                : 'Kitchen Mode: Thermal Hold Active'}
            </button>
          )}
          {userRole === 'Delivery Partner' && (
            <button
              type="button"
              onClick={() => setDetourAccepted((prev) => !prev)}
              className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer"
            >
              {detourAccepted ? 'Smart Detours: Accepting (+$2.40)' : 'Smart Detours: Paused'}
            </button>
          )}
          <button
            type="button"
            onClick={() => onSwitchRole('Customer')}
            className="px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-high cursor-pointer"
          >
            View Customer Portal
          </button>
        </div>
      </div>
    );
  };

  const renderRescheduleModal = () => {
    if (!rescheduleOpen) return null;
    return (
      <div
        className="fixed inset-0 z-50 bg-light-inverse-surface/50 backdrop-blur-sm flex items-center justify-center p-gutter-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reschedule-title"
      >
        <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-2xl flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h3 id="reschedule-title" className="font-headline text-headline-sm text-light-on-surface">
              Smart Order Rescheduling
            </h3>
            <button
              type="button"
              onClick={() => setRescheduleOpen(false)}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Select an approved delivery window for Order{' '}
            <span className="font-mono text-light-primary">{activeOrder.orderId}</span>. Kitchen
            &amp; courier readiness verified.
          </p>
          <div className="flex flex-col gap-2">
            {TIME_SLOTS.map((slot) => {
              const selected = selectedSlotId === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => {
                    setSelectedSlotId(slot.id);
                    setRescheduleConfirmed(false);
                  }}
                  className={`p-3 rounded-md border text-left flex items-center justify-between transition-colors cursor-pointer ${
                    selected
                      ? 'border-light-primary bg-light-surface-container'
                      : 'border-light-outline-variant bg-light-surface-container-lowest'
                  }`}
                >
                  <div>
                    <p
                      className={`font-label text-label-md ${
                        selected ? 'text-light-primary' : 'text-light-on-surface'
                      }`}
                    >
                      {slot.label}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {slot.note}
                    </p>
                  </div>
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      selected ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {slot.fee}
                  </span>
                </button>
              );
            })}
          </div>

          {rescheduleConfirmed && (
            <div className="rounded-md bg-light-surface-container text-light-primary p-3 font-label text-label-md">
              Reschedule confirmed! Updated ETA sent to your notifications.
            </div>
          )}

          <button
            type="button"
            onClick={handleConfirmSlot}
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
          >
            Confirm New Time Slot
          </button>
        </div>
      </div>
    );
  };

  if (activeSection === 'rescue') {
    return (
      <div className="p-gutter-lg flex flex-col gap-gutter-lg">
        {renderRoleBanner()}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Food Rescue Circle
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              3 nearby verified community hubs ready to receive freshness-checked meals.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSmartRedirect}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-md hover:brightness-95 cursor-pointer self-start"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              alt_route
            </span>
            <span>Reroute Active Order</span>
          </button>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {RESCUE_OPPORTUNITIES.map((hub) => (
            <article
              key={hub.id}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">
                    {hub.pointsBonus}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {hub.distance}
                  </span>
                </div>
                <h2 className="font-title text-title-lg text-light-on-surface">{hub.hubName}</h2>
                <p className="font-body text-body-sm text-light-secondary mt-1">{hub.window}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
                  {hub.capacity} • {hub.verifiedNote}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenSmartRedirect}
                className="w-full py-2.5 rounded-full bg-light-surface-container text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
              >
                Select in Smart Redirect
              </button>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (activeSection === 'donations') {
    return (
      <div className="p-gutter-lg flex flex-col gap-gutter-lg">
        {renderRoleBanner()}
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Community Donations &amp; Receipts
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Transparent impact ledger for every meal routed to local rescue partners.
          </p>
        </div>

        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                  <th className="py-3 px-4 font-label text-label-sm text-light-on-surface-variant">
                    Receipt ID
                  </th>
                  <th className="py-3 px-4 font-label text-label-sm text-light-on-surface-variant">
                    Date
                  </th>
                  <th className="py-3 px-4 font-label text-label-sm text-light-on-surface-variant">
                    Community Partner
                  </th>
                  <th className="py-3 px-4 font-label text-label-sm text-light-on-surface-variant">
                    Order
                  </th>
                  <th className="py-3 px-4 font-label text-label-sm text-light-on-surface-variant text-right">
                    Food Saved
                  </th>
                  <th className="py-3 px-4 font-label text-label-sm text-light-on-surface-variant text-right">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {DONATION_RECEIPTS.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-light-outline-variant/60 last:border-b-0 hover:bg-light-surface-container-low/50"
                  >
                    <td className="py-3.5 px-4 font-mono text-mono-md text-light-primary tabular-nums">
                      {row.id}
                    </td>
                    <td className="py-3.5 px-4 font-body text-body-md text-light-on-surface-variant">
                      {row.date}
                    </td>
                    <td className="py-3.5 px-4 font-title text-title-md text-light-on-surface">
                      {row.recipient}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {row.orderRef}
                    </td>
                    <td className="py-3.5 px-4 font-body text-body-md text-light-secondary text-right tabular-nums">
                      {row.weight}
                    </td>
                    <td className="py-3.5 px-4 font-label text-label-md text-light-on-surface text-right tabular-nums">
                      {row.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'history') {
    return (
      <div className="p-gutter-lg flex flex-col gap-gutter-lg">
        {renderRoleBanner()}
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Order History
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Past deliveries, reschedules, and verified smart redirection outcomes.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {PAST_ORDERS.map((order) => (
            <article
              key={order.id}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    {order.id}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    • {order.date}
                  </span>
                </div>
                <h2 className="font-title text-title-lg text-light-on-surface mt-1">
                  {order.restaurant}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{order.items}</p>
              </div>
              <div className="sm:text-right flex flex-col gap-1">
                <span className="inline-flex sm:self-end px-3 py-1 rounded-full bg-light-surface-container text-light-primary font-label text-label-sm">
                  {order.outcome}
                </span>
                <p className="font-label text-label-md text-light-on-surface tabular-nums">
                  {order.total} • Freshness {order.freshness}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (activeSection === 'profile') {
    return (
      <div className="p-gutter-lg flex flex-col gap-gutter-lg">
        {renderRoleBanner()}
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Profile &amp; Trusted Destinations
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Manage your saved addresses and pre-approved friends for one-tap delivery redirection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          <article className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-3">
            <h2 className="font-title text-title-lg text-light-on-surface">{userName}</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Active Role: <span className="font-label text-light-primary">{userRole}</span>
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {savedKg.toFixed(1)} kg rescued • {points.toLocaleString()} sustainability points
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              {(['Customer', 'Restaurant Partner', 'Delivery Partner', 'Administrator'] as UserRole[]).map(
                (role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => onSwitchRole(role)}
                    className={`px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer ${
                      userRole === role
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {role}
                  </button>
                )
              )}
            </div>
          </article>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {SAVED_ADDRESSES.map((addr) => (
              <article
                key={addr.id}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="font-label text-label-sm text-light-primary">{addr.label}</span>
                  <p className="font-title text-title-md text-light-on-surface mt-1">
                    {addr.address}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                    {addr.instructions}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'support') {
    return (
      <div className="p-gutter-lg flex flex-col gap-gutter-lg max-w-4xl">
        {renderRoleBanner()}
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Help &amp; Support
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Need help with an active delivery, freshness verification, or rescue receipt?
          </p>
        </div>

        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-lg text-light-on-surface">
            Message Logistics Support
          </h2>
          <textarea
            rows={4}
            value={supportNote}
            onChange={(e) => {
              setSupportNote(e.target.value);
              setSupportMessageSent(false);
            }}
            placeholder="Describe your question regarding Order #FL-4829 or a rescue transfer..."
            className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-3 font-body text-body-md focus:border-light-primary focus:outline-none"
          />
          {supportMessageSent && (
            <div className="rounded-md bg-light-surface-container text-light-primary p-3 font-label text-label-md">
              Support ticket logged for {activeOrder.orderId}. Our dispatch team responds in under 2
              minutes.
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              if (supportNote.trim()) {
                setSupportMessageSent(true);
                setSupportNote('');
              }
            }}
            className="self-start px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
          >
            Send Support Request
          </button>
        </div>
      </div>
    );
  }

  // Default Home / Discover / Orders / Rewards unified Customer Dashboard experience
  const showActiveOrder = activeSection === 'home' || activeSection === 'orders';
  const showStats = activeSection === 'home' || activeSection === 'rewards';
  const showDiscover = activeSection === 'home' || activeSection === 'discover';

  return (
    <>
      <div className="p-gutter-lg flex flex-col gap-gutter-xl">
        {renderRoleBanner()}

        {/* Welcome & Quick Actions */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Good afternoon, {firstName}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              You have 1 active order on the road and 3 nearby Food Rescue opportunities.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onOpenSmartRedirect}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-md hover:brightness-95 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                alt_route
              </span>
              <span>Redirect Active Order</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRescheduleConfirmed(false);
                setRescheduleOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                schedule
              </span>
              <span>Reschedule Slot</span>
            </button>
          </div>
        </section>

        {/* Active Order & Intelligent Reschedule/Redirect Card */}
        {showActiveOrder && (
          <section
            id="active-order"
            className="rounded-xl bg-light-primary text-light-on-primary p-gutter-lg lg:p-gutter-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center"
          >
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="px-3 py-1 rounded-full bg-accent text-on-accent font-label text-label-sm">
                  {activeOrder.statusLabel}
                </span>
                <span className="font-mono text-mono-md text-light-surface-container-high tabular-nums">
                  Order {activeOrder.orderId} • {activeOrder.restaurant}
                </span>
              </div>

              <h2 className="font-headline text-headline-md text-light-on-primary">
                {activeOrder.redirectedTo
                  ? `Order ${activeOrder.orderId} has been rerouted to ${activeOrder.redirectedTo.shortName} (${activeOrder.redirectedTo.etaLabel}).`
                  : activeOrder.rescheduledSlot
                  ? `Delivery rescheduled to ${activeOrder.rescheduledSlot}. Kitchen & courier hold confirmed.`
                  : `Your delivery partner is expected to reach you in ${activeOrder.etaMinutes} minutes. Would you like to reschedule or redirect your delivery?`}
              </h2>

              {/* 7-Stage Progress Bar */}
              <div
                className="flex items-center gap-1.5 pt-1"
                aria-label={`Order progress: ${activeOrder.stage} of 7 stages`}
              >
                {[1, 2, 3, 4, 5, 6, 7].map((step) => (
                  <span
                    key={step}
                    className={`h-2 flex-1 rounded-full ${
                      step <= activeOrder.stage ? 'bg-accent' : 'bg-light-secondary'
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-between font-label text-label-sm text-light-surface-container-high gap-2">
                <span>Placed</span>
                <span>Preparing</span>
                <span>Picked up</span>
                <span className="text-accent">
                  {activeOrder.redirectedTo
                    ? `Rerouted (${activeOrder.redirectedTo.etaLabel})`
                    : `Out for delivery (${activeOrder.etaMinutes} min)`}
                </span>
                <span>Delivered</span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-lg bg-light-secondary p-gutter-lg border border-accent/20 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-3">
                <ResilientImage
                  src={FOODLOOP_IMAGES.avatarCourier}
                  alt={`${activeOrder.courierName}, delivery partner`}
                  className="w-12 h-12 rounded-full object-cover border-2 border-accent shrink-0"
                  fallbackLabel="MV"
                  fallbackIcon="person"
                />
                <div>
                  <p className="font-title text-title-md text-light-on-primary">
                    {activeOrder.courierName}
                  </p>
                  <p className="font-body text-body-sm text-light-surface-container-high tabular-nums">
                    {activeOrder.courierRating} • {activeOrder.courierDistance} • Freshness{' '}
                    {activeOrder.freshnessPercent}%
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-gutter-sm">
                <button
                  type="button"
                  onClick={onOpenSmartRedirect}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-md hover:brightness-95 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    alt_route
                  </span>
                  <span>Redirect My Order</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRescheduleConfirmed(false);
                    setRescheduleOpen(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary border border-accent/30 font-label text-label-md hover:bg-light-primary/80 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Reschedule</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* FoodLoop Sustainability Stats */}
        {showStats && (
          <section id="rewards" className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Food Waste Prevented
              </span>
              <p className="font-headline text-headline-md text-light-primary tabular-nums">
                {savedKg.toFixed(1)} kg
              </p>
              <span className="font-body text-body-sm text-light-secondary">
                +2.4 kg this month
              </span>
            </article>
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Successful Redirects
              </span>
              <p className="font-headline text-headline-md text-light-primary tabular-nums">
                {redirectCount} orders
              </p>
              <span className="font-body text-body-sm text-light-secondary">
                100% recipient confirmed
              </span>
            </article>
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Sustainability Score
              </span>
              <p className="font-headline text-headline-md text-light-primary tabular-nums">
                94 / 100
              </p>
              <span className="font-body text-body-sm text-light-secondary">
                Top 5% in Downtown
              </span>
            </article>
            <article className="rounded-lg bg-light-surface-container border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-2">
              <span className="font-label text-label-md text-light-primary">
                Community Contributions
              </span>
              <p className="font-headline text-headline-md text-light-on-surface tabular-nums">
                ${communityTotal.toFixed(2)}
              </p>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                3 verified charities
              </span>
            </article>
          </section>
        )}

        {/* Food Discovery & Filters */}
        {showDiscover && (
          <section id="discover" className="flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Recommended restaurants
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Verified FoodLoop kitchens supporting smart rescheduling and rescue.
                </p>
              </div>
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Dietary and cuisine filters"
              >
                {(
                  [
                    { key: 'all', label: 'All' },
                    { key: 'veg', label: 'Veg Only' },
                    { key: 'non-veg', label: 'Non-Veg' },
                    { key: 'rescue', label: 'Rescue Partners' },
                  ] as { key: DietaryFilter; label: string }[]
                ).map((chip) => {
                  const active = filter === chip.key;
                  return (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => setFilter(chip.key)}
                      className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredRestaurants.length === 0 ? (
              <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center">
                <p className="font-title text-title-md text-light-on-surface">
                  No restaurants match your current filter
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  Try clearing your search or switching back to All restaurants.
                </p>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="mt-4 px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer"
                >
                  Show All Restaurants
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                {filteredRestaurants.map((restaurant) => {
                  const isAdded = Boolean(addedIds[restaurant.id]);
                  return (
                    <article
                      key={restaurant.id}
                      className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm flex flex-col justify-between h-full"
                    >
                      <div>
                        <div className="relative h-48">
                          <ResilientImage
                            src={restaurant.image}
                            alt={restaurant.imageAlt}
                            className="w-full h-full object-cover"
                            fallbackLabel={restaurant.name}
                          />
                          <span
                            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full font-label text-label-sm ${
                              restaurant.badgeVariant === 'accent'
                                ? 'bg-accent text-on-accent'
                                : 'bg-light-surface-container-lowest text-light-primary'
                            }`}
                          >
                            {restaurant.badgeText}
                          </span>
                        </div>
                        <div className="p-gutter-lg flex flex-col gap-2">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-title text-title-lg text-light-on-surface">
                              {restaurant.name}
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-full bg-highlight text-on-highlight font-label text-label-sm tabular-nums shrink-0">
                              {restaurant.rating}
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {restaurant.meta}
                          </p>
                          <p className="font-body text-body-md text-light-on-surface">
                            Popular: {restaurant.popularDish} (${restaurant.price.toFixed(2)})
                          </p>
                        </div>
                      </div>
                      <div className="px-gutter-lg pb-gutter-lg flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddClick(restaurant)}
                          className="w-full py-2.5 rounded-full bg-light-surface-container text-light-on-secondary-container font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                        >
                          {isAdded ? 'Added to Cart ✓' : restaurant.buttonLabel}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Rewards progress card when viewing Rewards specifically */}
        {activeSection === 'rewards' && (
          <section className="rounded-xl bg-light-surface-container border border-light-outline-variant p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="font-label text-label-sm text-light-primary">
                Current Milestone Tier
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface mt-1">
                Waste Reduction Hero — {points.toLocaleString()} Points
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                260 more points unlocks a complimentary Rescue Partner meal credit for a community
                pantry.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectSection('rescue')}
              className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer shrink-0"
            >
              Explore Rescue Hubs
            </button>
          </section>
        )}
      </div>

      {renderRescheduleModal()}
    </>
  );
}
