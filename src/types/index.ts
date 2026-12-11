import type {SyncStatus} from './failureRecovery';

export type Language = 'en' | 'hi' | 'te';

export type PortalView =
  | 'marketplace'
  | 'seller-stats'
  | 'seller-orders'
  | 'seller-products'
  | 'seller-schemes'
  | 'delivery';

export type WeightKey = '250g' | '500g' | '1kg' | '2kg';

export type TrustBadgeType = 'women_owned' | 'differently_abled';

export type ProductCategory = 'all' | 'pickles' | 'handicrafts' | 'spices';

export type OrderStatus = 'pending' | 'accepted' | 'packing' | 'ready';

export type TransportMode = 'walking' | 'bicycle' | 'e_rickshaw' | 'packaging';

export interface LocalizedText {
  en: string;
  hi: string;
  te: string;
}

export interface Seller {
  id: string;
  name: LocalizedText;
  initials: string;
  village: LocalizedText;
  badge: TrustBadgeType;
  story: LocalizedText;
  rating: number;
  yearsActive: number;
  bankAccount: string;
  upiId: string;
}

export interface WeightOption {
  weight: WeightKey;
  label: LocalizedText;
  priceInr: number;
}

export interface Product {
  id: string;
  sellerId: string;
  category: Exclude<ProductCategory, 'all'>;
  searchGroup: 'pickle' | 'basket' | 'terracotta' | 'papad';
  name: LocalizedText;
  shortDesc: LocalizedText;
  imageUrl: string;
  defaultWeight: WeightKey;
  options: WeightOption[];
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
  isUnlisted?: boolean;
  prepTimeHours: number;
}

export interface CartItem {
  productId: string;
  sellerId: string;
  weight: WeightKey;
  priceInr: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  villageAddress: string;
  paymentMethod: 'upi' | 'cod';
  items: {
    productId: string;
    productName: LocalizedText;
    sellerId: string;
    sellerName: LocalizedText;
    weight: WeightKey;
    quantity: number;
    subtotalInr: number;
  }[];
  totalInr: number;
  status: OrderStatus;
  createdAt: string;
  dispatchedToDelivery: boolean;
  idempotencyKey?: string;
  syncStatus?: SyncStatus;
  syncError?: string;
}

export interface AiInsight {
  id: string;
  impactTag: LocalizedText;
  title: LocalizedText;
  recommendation: LocalizedText;
  actionLabel: LocalizedText;
  planned: boolean;
}

export type AuthRole = 'buyer' | 'seller' | 'delivery';

export interface UserSession {
  role: AuthRole;
  name: string;
  phone: string;
  sellerId?: string;
}

export interface PaymentTransaction {
  id: string;
  sellerId: string;
  date: string;
  orderRef: string;
  amountInr: number;
  channel: LocalizedText;
  status: 'settled' | 'pending';
  idempotencyKey?: string;
  syncStatus?: SyncStatus;
}

export interface GovernmentScheme {
  id: string;
  title: LocalizedText;
  ministry: LocalizedText;
  benefitAmount: LocalizedText;
  summary: LocalizedText;
  eligibility: LocalizedText[];
}

export interface DeliveryTask {
  id: string;
  orderId: string;
  pickupLocation: LocalizedText;
  dropoffLocation: LocalizedText;
  distanceKm: number;
  weightKg: number;
  payoutInr: number;
  recommendedMode: TransportMode;
  itemSummary: LocalizedText;
  status: 'available' | 'accepted' | 'picked_up' | 'delivered';
  completedAt?: string;
}

export interface DeliveryPartnerProfile {
  name: string;
  phone: string;
  village: string;
  role: TransportMode;
  specialNeedsSupport: boolean;
  accessibilityPrefs: string[];
  registered: boolean;
  availableForWork?: boolean;
}
