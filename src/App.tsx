import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { AuthPortal } from './components/AuthPortal';
import { CustomerDashboard } from './components/CustomerDashboard';
import { PublicLandingPage } from './components/PublicLandingPage';
import { SmartRedirectView } from './components/SmartRedirectView';
import { INITIAL_ACTIVE_ORDER, INITIAL_NOTIFICATIONS } from './data/foodloopData';
import {
  ActiveOrderState,
  AppScreen,
  CartItem,
  DashboardSection,
  NotificationItem,
  RedirectDestination,
  RestaurantItem,
  UserRole,
} from './types';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authPreselectedRole, setAuthPreselectedRole] = useState<UserRole>('Customer');

  const [userRole, setUserRole] = useState<UserRole>('Customer');
  const [userName, setUserName] = useState('Maya Lin');
  const [activeSection, setActiveSection] = useState<DashboardSection>('home');
  const [searchQuery, setSearchQuery] = useState('');

  const [activeOrder, setActiveOrder] = useState<ActiveOrderState>(INITIAL_ACTIVE_ORDER);
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'green-bowl',
      restaurantName: 'Green Bowl Kitchen',
      dishName: 'Roasted Quinoa & Avocado Bowl',
      price: 14.2,
      quantity: 2,
    },
  ]);

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [savedKg, setSavedKg] = useState(14.8);
  const [redirectCount, setRedirectCount] = useState(6);
  const [communityTotal, setCommunityTotal] = useState(38.0);
  const [points, setPoints] = useState(1240);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen, activeSection]);

  const handleNavigateAuth = (
    mode: 'login' | 'register' = 'login',
    preselectedRole: UserRole = 'Customer'
  ) => {
    setAuthMode(mode);
    setAuthPreselectedRole(preselectedRole);
    setScreen('auth');
  };

  const handleAuthComplete = (role: UserRole, name: string) => {
    setUserRole(role);
    setUserName(name || 'Maya Lin');
    setActiveSection('home');
    setScreen('dashboard');
  };

  const handleAddToCart = (restaurant: RestaurantItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === restaurant.id);
      if (existing) {
        return prev.map((item) =>
          item.id === restaurant.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: restaurant.id,
          restaurantName: restaurant.name,
          dishName: restaurant.popularDish,
          price: restaurant.price,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleConfirmReschedule = (slotLabel: string) => {
    setActiveOrder((prev) => ({
      ...prev,
      rescheduledSlot: slotLabel,
      redirectedTo: null,
      statusLabel: 'Rescheduled Slot',
    }));
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `Order ${activeOrder.orderId} rescheduled`,
        detail: `Confirmed delivery window: ${slotLabel}. Kitchen & courier notified.`,
        time: 'Just now',
        unread: true,
      },
      ...prev,
    ]);
  };

  const handleConfirmRedirect = (destination: RedirectDestination) => {
    const isFirstRedirect = !activeOrder.redirectedTo || activeOrder.redirectedTo.id !== destination.id;

    setActiveOrder((prev) => ({
      ...prev,
      redirectedTo: destination,
      rescheduledSlot: null,
      statusLabel: 'Rerouted Live',
    }));

    if (isFirstRedirect) {
      setRedirectCount((c) => c + 1);
      setSavedKg((k) => Number((k + 1.2).toFixed(1)));
      setPoints((p) => p + destination.pointsEarned);
      if (destination.id === 'pantry' || destination.id === 'kitchen') {
        setCommunityTotal((t) => Number((t + 14.2).toFixed(2)));
      }
    }

    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `Order ${activeOrder.orderId} rerouted`,
        detail: `Marcus Vance is now heading to ${destination.shortName} (${destination.etaLabel}).`,
        time: 'Just now',
        unread: true,
      },
      ...prev,
    ]);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  if (screen === 'landing') {
    return <PublicLandingPage onNavigateAuth={handleNavigateAuth} />;
  }

  if (screen === 'auth') {
    return (
      <AuthPortal
        initialMode={authMode}
        initialRole={authPreselectedRole}
        onNavigateLanding={() => setScreen('landing')}
        onAuthComplete={handleAuthComplete}
      />
    );
  }

  return (
    <AppShell
      currentScreen={screen}
      activeSection={activeSection}
      userRole={userRole}
      userName={userName}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onSelectScreen={(next) => setScreen(next)}
      onSelectSection={(section) => setActiveSection(section)}
      onNavigateLanding={() => setScreen('landing')}
      onSwitchAccount={() => handleNavigateAuth('login', userRole)}
      cart={cart}
      onUpdateCartQty={handleUpdateCartQty}
      onClearCart={handleClearCart}
      notifications={notifications}
      onMarkAllRead={handleMarkAllRead}
      savedKg={savedKg}
      points={points}
    >
      {screen === 'smart-redirect' ? (
        <SmartRedirectView
          activeOrder={activeOrder}
          searchQuery={searchQuery}
          onConfirmRedirect={handleConfirmRedirect}
          onBackToDashboard={() => {
            setActiveSection('home');
            setScreen('dashboard');
          }}
        />
      ) : (
        <CustomerDashboard
          activeSection={activeSection}
          userRole={userRole}
          userName={userName}
          activeOrder={activeOrder}
          searchQuery={searchQuery}
          savedKg={savedKg}
          redirectCount={redirectCount}
          communityTotal={communityTotal}
          points={points}
          onOpenSmartRedirect={() => setScreen('smart-redirect')}
          onSelectSection={(section) => setActiveSection(section)}
          onAddToCart={handleAddToCart}
          onConfirmReschedule={handleConfirmReschedule}
          onSwitchRole={(role) => setUserRole(role)}
        />
      )}
    </AppShell>
  );
}
