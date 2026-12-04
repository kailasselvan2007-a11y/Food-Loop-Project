import { ReactNode, useState } from 'react';
import { SAVED_ADDRESSES } from '../data/foodloopData';
import {
  AppScreen,
  CartItem,
  DashboardSection,
  NotificationItem,
  UserRole,
} from '../types';

interface AppShellProps {
  currentScreen: AppScreen;
  activeSection: DashboardSection;
  userRole: UserRole;
  userName: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectScreen: (screen: AppScreen) => void;
  onSelectSection: (section: DashboardSection) => void;
  onNavigateLanding: () => void;
  onSwitchAccount: () => void;
  cart: CartItem[];
  onUpdateCartQty: (id: string, delta: number) => void;
  onClearCart: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  savedKg: number;
  points: number;
  children: ReactNode;
}

const NAV_ITEMS: {
  id: DashboardSection | 'smart-redirect';
  label: string;
  icon: string;
  badge?: string;
}[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'discover', label: 'Explore Restaurants', icon: 'explore' },
  { id: 'orders', label: 'My Orders', icon: 'receipt_long' },
  { id: 'smart-redirect', label: 'Smart Redirect', icon: 'alt_route', badge: 'Live' },
  { id: 'rescue', label: 'Food Rescue', icon: 'eco' },
  { id: 'donations', label: 'Donations', icon: 'volunteer_activism' },
  { id: 'rewards', label: 'Rewards', icon: 'workspace_premium' },
  { id: 'history', label: 'Order History', icon: 'history' },
  { id: 'profile', label: 'Profile', icon: 'person' },
  { id: 'support', label: 'Help & Support', icon: 'help' },
];

export function AppShell({
  currentScreen,
  activeSection,
  userRole,
  userName,
  searchQuery,
  onSearchChange,
  onSelectScreen,
  onSelectSection,
  onNavigateLanding,
  onSwitchAccount,
  cart,
  onUpdateCartQty,
  onClearCart,
  notifications,
  onMarkAllRead,
  savedKg,
  points,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [addressMenuOpen, setAddressMenuOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(SAVED_ADDRESSES[0].address);
  const [checkoutDone, setCheckoutDone] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const initials = userName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || 'ML';

  const handleNavClick = (id: DashboardSection | 'smart-redirect') => {
    setMobileMenuOpen(false);
    if (id === 'smart-redirect') {
      onSelectScreen('smart-redirect');
    } else {
      onSelectSection(id);
      onSelectScreen('dashboard');
    }
  };

  const portalSubtitle =
    userRole === 'Customer' ? 'Customer Portal' : `${userRole} Portal`;

  const renderNavContent = () => (
    <>
      <div className="flex flex-col gap-gutter-lg">
        <button
          type="button"
          onClick={onNavigateLanding}
          className="flex items-center gap-2.5 px-2 py-1 text-left cursor-pointer"
        >
          <div className="w-9 h-9 rounded-md bg-light-primary text-accent flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              alt_route
            </span>
          </div>
          <div>
            <span className="font-headline text-headline-sm text-light-on-surface block leading-none">
              FoodLoop
            </span>
            <span className="font-label text-label-sm text-light-secondary">{portalSubtitle}</span>
          </div>
        </button>

        <nav className="flex flex-col gap-1" aria-label="Customer navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'smart-redirect'
                ? currentScreen === 'smart-redirect'
                : currentScreen === 'dashboard' && activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md font-label text-label-md transition-colors cursor-pointer text-left ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="rounded-lg bg-light-surface-container p-gutter-md border border-light-outline-variant">
        <p className="font-label text-label-md text-light-primary">Waste Reduction Hero</p>
        <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 tabular-nums">
          {savedKg.toFixed(1)} kg food saved • {points.toLocaleString()} pts
        </p>
        <button
          type="button"
          onClick={onSwitchAccount}
          className="inline-flex items-center gap-1.5 mt-3 font-label text-label-sm text-light-secondary hover:underline cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            logout
          </span>
          Switch Account
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-light-background text-light-on-background">
      {/* Persistent Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:shrink-0 min-h-screen bg-light-surface-container-lowest border-r border-light-outline-variant p-gutter-md justify-between">
        {renderNavContent()}
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-light-inverse-surface/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-light-surface-container-lowest border-r border-light-outline-variant p-gutter-md flex flex-col justify-between overflow-y-auto">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="w-9 h-9 rounded-full hover:bg-light-surface-container flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            {renderNavContent()}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-light-background/95 backdrop-blur-md border-b border-light-outline-variant px-gutter-lg py-3.5 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md min-w-0 relative">
            {currentScreen === 'smart-redirect' ? (
              <button
                type="button"
                onClick={() => onSelectScreen('dashboard')}
                aria-label="Back to dashboard"
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation"
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">menu</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setAddressMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors cursor-pointer min-w-0"
            >
              <span
                className="material-symbols-outlined text-[18px] text-light-primary shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="font-label text-label-md text-light-on-surface truncate max-w-[180px] sm:max-w-[260px]">
                {selectedAddress}
              </span>
              <span
                className="material-symbols-outlined text-[16px] text-light-on-surface-variant shrink-0"
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {addressMenuOpen && (
              <div className="absolute left-0 top-12 w-80 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-xl p-3 z-40">
                <p className="font-label text-label-sm text-light-on-surface-variant px-2 pb-2">
                  Delivery Address
                </p>
                <div className="flex flex-col gap-1">
                  {SAVED_ADDRESSES.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => {
                        setSelectedAddress(addr.address);
                        setAddressMenuOpen(false);
                      }}
                      className={`p-2.5 rounded-md text-left transition-colors cursor-pointer ${
                        selectedAddress === addr.address
                          ? 'bg-light-surface-container text-light-primary'
                          : 'hover:bg-light-surface-container-low text-light-on-surface'
                      }`}
                    >
                      <p className="font-label text-label-md">{addr.label}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {addr.address}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="hidden md:flex items-center flex-1 max-w-md relative">
            <span
              className="material-symbols-outlined text-[20px] text-light-outline absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                currentScreen === 'smart-redirect'
                  ? 'Search nearby hubs or saved addresses...'
                  : 'Search restaurants, bowls, or cuisines...'
              }
              className="w-full pl-10 pr-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-gutter-sm relative">
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((prev) => !prev);
                setCartOpen(false);
              }}
              aria-label="Notifications"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                notifications
              </span>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setCartOpen((prev) => !prev);
                setNotificationsOpen(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_bag
              </span>
              <span className="tabular-nums">{totalCartItems}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('profile')}
              title={`${userName} (${userRole})`}
              className="w-10 h-10 rounded-full bg-light-surface-container border border-light-outline-variant flex items-center justify-center font-label text-label-md text-light-primary hover:border-light-primary transition-colors cursor-pointer"
            >
              {initials}
            </button>

            {/* Notifications Popover */}
            {notificationsOpen && (
              <div className="absolute right-0 top-13 w-80 sm:w-96 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-xl p-4 z-40">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-title text-title-md text-light-on-surface">Notifications</h3>
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="font-label text-label-sm text-light-primary hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-lg border ${
                        n.unread
                          ? 'bg-light-surface-container border-light-outline-variant'
                          : 'bg-light-surface-container-low border-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-label text-label-md text-light-on-surface">{n.title}</p>
                        <span className="font-body text-body-sm text-light-on-surface-variant shrink-0">
                          {n.time}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                        {n.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cart Popover / Drawer */}
            {cartOpen && (
              <div className="absolute right-0 top-13 w-80 sm:w-96 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-xl p-4 z-40">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Your Bag ({totalCartItems})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    aria-label="Close bag"
                    className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>

                {checkoutDone ? (
                  <div className="rounded-lg bg-light-surface-container p-4 text-center flex flex-col gap-2">
                    <span
                      className="material-symbols-outlined text-[28px] text-light-primary mx-auto"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <p className="font-label text-label-md text-light-primary">
                      Order Submitted to Kitchen
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Smart Rescheduling &amp; Redirect protection enabled automatically.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCheckoutDone(false);
                        setCartOpen(false);
                      }}
                      className="mt-2 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                ) : cart.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant py-6 text-center">
                    Your bag is empty. Add a dish from Recommended Restaurants.
                  </p>
                ) : (
                  <>
                    <div className="flex flex-col gap-2.5 max-h-64 overflow-y-auto">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="font-label text-label-md text-light-on-surface truncate">
                              {item.dishName}
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                              {item.restaurantName} • ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onUpdateCartQty(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.dishName}`}
                              className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center font-label text-label-md cursor-pointer"
                            >
                              -
                            </button>
                            <span className="font-mono text-mono-md w-5 text-center tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateCartQty(item.id, 1)}
                              aria-label={`Increase quantity of ${item.dishName}`}
                              className="w-7 h-7 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center font-label text-label-md cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-light-outline-variant mt-3 pt-3 flex items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface-variant">
                        Subtotal
                      </span>
                      <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                        ${cartSubtotal.toFixed(2)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClearCart();
                        setCheckoutDone(true);
                      }}
                      className="w-full mt-3 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
                    >
                      Place Order with Rescue Protection
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
