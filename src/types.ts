export type AppScreen = 'landing' | 'auth' | 'dashboard' | 'smart-redirect';

export type UserRole =
  | 'Customer'
  | 'Restaurant Partner'
  | 'Delivery Partner'
  | 'Administrator';

export type DashboardSection =
  | 'home'
  | 'discover'
  | 'orders'
  | 'rescue'
  | 'donations'
  | 'rewards'
  | 'history'
  | 'profile'
  | 'support';

export interface RestaurantItem {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  badgeText: string;
  badgeVariant: 'accent' | 'light';
  rating: string;
  meta: string;
  popularDish: string;
  price: number;
  buttonLabel: string;
  categories: ('veg' | 'non-veg' | 'rescue')[];
  freshnessScore: number;
  ecoPackaging: string;
}

export interface CartItem {
  id: string;
  restaurantName: string;
  dishName: string;
  price: number;
  quantity: number;
}

export interface RedirectDestination {
  id: 'friend' | 'pantry' | 'studio' | 'kitchen';
  categoryLabel: string;
  categoryColorClass: string;
  title: string;
  pinLabel: string;
  shortName: string;
  detailLine: string;
  matchScore: string;
  matchBadgeClass: string;
  routePath: string;
  etaLabel: string;
  pinCoords: { x: number; y: number; textX: number; textY: number };
  pinStroke: string;
  extraFee: number;
  pointsEarned: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export interface ActiveOrderState {
  orderId: string;
  restaurant: string;
  itemsSummary: string;
  courierName: string;
  courierRating: string;
  courierDistance: string;
  freshnessPercent: number;
  etaMinutes: number;
  stage: number;
  statusLabel: string;
  rescheduledSlot: string | null;
  redirectedTo: RedirectDestination | null;
}
