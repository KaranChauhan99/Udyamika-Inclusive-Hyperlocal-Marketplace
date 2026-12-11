import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {
  INITIAL_AI_INSIGHTS,
  INITIAL_DELIVERY_TASKS,
  INITIAL_ORDERS,
  INITIAL_PAYMENTS,
  PRODUCTS as INITIAL_PRODUCTS,
  SELLERS as INITIAL_SELLERS,
} from '../data/mockData';
import {TRANSLATIONS, TranslationDictionary} from '../i18n/translations';
import {generateIdempotencyKey} from '../services/syncService';
import {useFailureRecovery} from './FailureRecoveryContext';
import {
  AiInsight,
  CartItem,
  DeliveryPartnerProfile,
  DeliveryTask,
  Language,
  Order,
  OrderStatus,
  PaymentTransaction,
  PortalView,
  Product,
  ProductCategory,
  Seller,
  TrustBadgeType,
  UserSession,
  WeightKey,
} from '../types';

export type TextScale = 'normal' | 'large' | 'xlarge';

export interface NewProductInput {
  name: string;
  description: string;
  category: Exclude<ProductCategory, 'all'>;
  imageUrl: string;
  price250g: number;
  price500g: number;
  price1kg: number;
  price2kg: number;
}

export interface NewSellerInput {
  name: string;
  phone: string;
  village: string;
  badge: TrustBadgeType;
  story: string;
  upiId: string;
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  portal: PortalView;
  setPortal: (portal: PortalView) => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;

  // Auth / Role Session
  session: UserSession | null;
  loginAsBuyer: (name: string, phone: string) => void;
  loginAsExistingSeller: (sellerId: string) => void;
  registerAndLoginSeller: (input: NewSellerInput) => void;
  loginAsDeliveryPartner: (profile: Omit<DeliveryPartnerProfile, 'registered'>) => void;
  signOut: () => void;

  // Dynamic Sellers & Catalog
  sellers: Seller[];
  products: Product[];
  addSellerProduct: (input: NewProductInput) => Product | null;
  toggleProductStock: (productId: string) => void;
  toggleProductListed: (productId: string) => void;

  // Marketplace & Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (productId: string, weight: WeightKey) => void;
  updateCartQty: (productId: string, weight: WeightKey, delta: number) => void;
  removeFromCart: (productId: string, weight: WeightKey) => void;
  placeOrder: (details: {
    customerName: string;
    customerPhone: string;
    villageAddress: string;
    paymentMethod: 'upi' | 'cod';
  }) => Promise<Order>;

  // Seller Dashboard
  orders: Order[];
  updateOrderStatus: (orderId: string, nextStatus: OrderStatus) => void;
  insights: AiInsight[];
  toggleInsightPlanned: (insightId: string) => void;
  payments: PaymentTransaction[];

  // Delivery Portal
  deliveryTasks: DeliveryTask[];
  acceptDeliveryTask: (taskId: string) => void;
  advanceDeliveryTask: (taskId: string, nextStatus: 'picked_up' | 'delivered') => void;
  partnerProfile: DeliveryPartnerProfile;
  savePartnerProfile: (profile: DeliveryPartnerProfile) => void;
  togglePartnerAvailability: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEYS = {
  language: 'gramsetu_lang',
  contrast: 'gramsetu_contrast',
  darkMode: 'udyamika_dark_mode',
  scale: 'gramsetu_scale',
  session: 'gramsetu_session',
  customSellers: 'gramsetu_custom_sellers',
  customProducts: 'gramsetu_custom_products',
  productOverrides: 'gramsetu_product_overrides',
  cart: 'gramsetu_cart',
  orders: 'gramsetu_orders',
  tasks: 'gramsetu_tasks',
  partner: 'gramsetu_partner',
};

const DEFAULT_PARTNER: DeliveryPartnerProfile = {
  name: '',
  phone: '',
  village: '',
  role: 'bicycle',
  specialNeedsSupport: false,
  accessibilityPrefs: [],
  registered: false,
  availableForWork: true,
};

export const AppProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {
    transactions: recoveryTransactions,
    enqueueAndSyncTransaction,
  } = useFailureRecovery();

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.language);
    return saved === 'hi' || saved === 'te' ? saved : 'en';
  });

  const [session, setSession] = useState<UserSession | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.session);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [portal, setPortal] = useState<PortalView>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.session);
      const parsed = raw ? (JSON.parse(raw) as UserSession) : null;
      if (parsed?.role === 'seller') return 'seller-stats';
      if (parsed?.role === 'delivery') return 'delivery';
      return 'marketplace';
    } catch {
      return 'marketplace';
    }
  });

  const [highContrast, setHighContrast] = useState<boolean>(
    () => localStorage.getItem(STORAGE_KEYS.contrast) === 'true',
  );
  const [darkMode, setDarkMode] = useState<boolean>(
    () => localStorage.getItem(STORAGE_KEYS.darkMode) === 'true',
  );
  const [textScale, setTextScale] = useState<TextScale>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.scale);
    return saved === 'large' || saved === 'xlarge' ? saved : 'normal';
  });

  const [customSellers, setCustomSellers] = useState<Seller[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.customSellers);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [customProducts, setCustomProducts] = useState<Product[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.customProducts);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [productOverrides, setProductOverrides] = useState<
    Record<string, {stockStatus?: 'in_stock' | 'low_stock' | 'out_of_stock'; isUnlisted?: boolean}>
  >(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.productOverrides);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const sellers = useMemo(() => [...customSellers, ...INITIAL_SELLERS], [customSellers]);
  const products = useMemo(
    () =>
      [...customProducts, ...INITIAL_PRODUCTS].map((p) => {
        const override = productOverrides[p.id];
        if (!override) return p;
        return {
          ...p,
          stockStatus: override.stockStatus ?? p.stockStatus,
          isUnlisted: override.isUnlisted ?? p.isUnlisted ?? false,
        };
      }),
    [customProducts, productOverrides],
  );

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.orders);
      return raw ? JSON.parse(raw) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [insights, setInsights] = useState<AiInsight[]>(INITIAL_AI_INSIGHTS);
  const [payments, setPayments] = useState<PaymentTransaction[]>(INITIAL_PAYMENTS);

  const [deliveryTasks, setDeliveryTasks] = useState<DeliveryTask[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.tasks);
      return raw ? JSON.parse(raw) : INITIAL_DELIVERY_TASKS;
    } catch {
      return INITIAL_DELIVERY_TASKS;
    }
  });

  const [partnerProfile, setPartnerProfile] = useState<DeliveryPartnerProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.partner);
      return raw ? JSON.parse(raw) : DEFAULT_PARTNER;
    } catch {
      return DEFAULT_PARTNER;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.language, language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.contrast, String(highContrast));
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.darkMode, String(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.scale, textScale);
    document.documentElement.classList.remove('font-large', 'font-xlarge');
    if (textScale === 'large') document.documentElement.classList.add('font-large');
    if (textScale === 'xlarge') document.documentElement.classList.add('font-xlarge');
  }, [textScale]);

  useEffect(() => {
    if (session) {
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
    } else {
      localStorage.removeItem(STORAGE_KEYS.session);
    }
  }, [session]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customSellers, JSON.stringify(customSellers));
    } catch {
      // Ignore storage quota warning
    }
  }, [customSellers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customProducts, JSON.stringify(customProducts));
    } catch {
      // Ignore storage quota warning
    }
  }, [customProducts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.productOverrides, JSON.stringify(productOverrides));
    } catch {
      // Ignore storage quota warning
    }
  }, [productOverrides]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(deliveryTasks));
  }, [deliveryTasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.partner, JSON.stringify(partnerProfile));
  }, [partnerProfile]);

  // Hydrate and reconcile offline / queued IndexedDB transactions into orders & payments without duplicates
  useEffect(() => {
    if (recoveryTransactions.length === 0) return;

    setOrders((prev) => {
      const next = [...prev];
      for (const rec of recoveryTransactions) {
        const idx = next.findIndex(
          (o) =>
            (o.idempotencyKey && o.idempotencyKey === rec.idempotencyKey) ||
            o.id === rec.order.id,
        );
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            idempotencyKey: rec.idempotencyKey,
            syncStatus: rec.syncStatus,
            syncError: rec.lastError,
          };
        } else {
          next.unshift({
            ...rec.order,
            idempotencyKey: rec.idempotencyKey,
            syncStatus: rec.syncStatus,
            syncError: rec.lastError,
          });
        }
      }
      return next;
    });

    setPayments((prev) => {
      const next = [...prev];
      for (const rec of recoveryTransactions) {
        const idx = next.findIndex(
          (p) =>
            (p.idempotencyKey && p.idempotencyKey === rec.idempotencyKey) ||
            p.orderRef === rec.order.id,
        );
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            idempotencyKey: rec.idempotencyKey,
            syncStatus: rec.syncStatus,
          };
        } else {
          next.unshift({
            ...rec.payment,
            idempotencyKey: rec.idempotencyKey,
            syncStatus: rec.syncStatus,
          });
        }
      }
      return next;
    });
  }, [recoveryTransactions]);

  const loginAsBuyer = (name: string, phone: string) => {
    setSession({role: 'buyer', name, phone});
    setPortal('marketplace');
  };

  const loginAsExistingSeller = (sellerId: string) => {
    const seller = sellers.find((s) => s.id === sellerId);
    if (!seller) return;
    setSession({
      role: 'seller',
      name: seller.name[language],
      phone: '9848000123',
      sellerId: seller.id,
    });
    setPortal('seller-stats');
  };

  const registerAndLoginSeller = (input: NewSellerInput) => {
    const clean = input.name.trim();
    const parts = clean.split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : clean.slice(0, 2).toUpperCase();
    const sellerId = `seller-${Date.now()}`;
    const newSeller: Seller = {
      id: sellerId,
      name: {en: clean, hi: clean, te: clean},
      initials,
      village: {en: input.village.trim(), hi: input.village.trim(), te: input.village.trim()},
      badge: input.badge,
      story: {
        en: input.story.trim() || 'Independent rural artisan crafting fresh homemade goods.',
        hi: input.story.trim() || 'ताज़े घर-बने उत्पाद बनाने वाले ग्रामीण कारीगर।',
        te: input.story.trim() || 'ఇంట్లో తయారుచేసిన స్వచ్ఛమైన గ్రామీణ ఉత్పత్తులు.',
      },
      rating: 5.0,
      yearsActive: 1,
      bankAccount: 'Linked Gramin Bank',
      upiId: input.upiId.trim() || `${clean.toLowerCase().replace(/\s+/g, '')}@upi`,
    };

    setCustomSellers((prev) => [newSeller, ...prev]);
    setSession({
      role: 'seller',
      name: clean,
      phone: input.phone.trim(),
      sellerId,
    });
    setPortal('seller-stats');
  };

  const loginAsDeliveryPartner = (profile: Omit<DeliveryPartnerProfile, 'registered'>) => {
    setPartnerProfile({...profile, registered: true, availableForWork: true});
    setSession({
      role: 'delivery',
      name: profile.name.trim(),
      phone: profile.phone.trim(),
    });
    setPortal('delivery');
  };

  const signOut = () => {
    setSession(null);
    setIsCartOpen(false);
  };

  const addSellerProduct = (input: NewProductInput): Product | null => {
    if (!session || session.role !== 'seller' || !session.sellerId) return null;
    const searchGroup =
      input.category === 'pickles'
        ? 'pickle'
        : input.category === 'handicrafts'
          ? 'basket'
          : 'papad';

    const newProduct: Product = {
      id: `prod-custom-${Date.now()}`,
      sellerId: session.sellerId,
      category: input.category,
      searchGroup,
      name: {
        en: input.name.trim(),
        hi: input.name.trim(),
        te: input.name.trim(),
      },
      shortDesc: {
        en: input.description.trim(),
        hi: input.description.trim(),
        te: input.description.trim(),
      },
      imageUrl: input.imageUrl,
      defaultWeight: '500g',
      options: [
        {weight: '250g', label: {en: '250g', hi: '250 ग्राम', te: '250 గ్రా'}, priceInr: input.price250g},
        {weight: '500g', label: {en: '500g (1/2 kg)', hi: '500 ग्राम (1/2 किग्रा)', te: '500 గ్రా (1/2 కిలో)'}, priceInr: input.price500g},
        {weight: '1kg', label: {en: '1 kg', hi: '1 किग्रा', te: '1 కిలో'}, priceInr: input.price1kg},
        {weight: '2kg', label: {en: '2 kg', hi: '2 किग्रा', te: '2 కిలోలు'}, priceInr: input.price2kg},
      ],
      stockStatus: 'in_stock',
      prepTimeHours: 4,
    };

    setCustomProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const toggleProductStock = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const nextStock = prod.stockStatus === 'out_of_stock' ? 'in_stock' : 'out_of_stock';
    setProductOverrides((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        stockStatus: nextStock,
      },
    }));
  };

  const toggleProductListed = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const nextUnlisted = !prod.isUnlisted;
    setProductOverrides((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        isUnlisted: nextUnlisted,
      },
    }));
  };

  const addToCart = (productId: string, weight: WeightKey) => {
    const product = products.find((p) => p.id === productId);
    if (!product || product.isUnlisted || product.stockStatus === 'out_of_stock') return;
    const option = product.options.find((o) => o.weight === weight) || product.options[0];
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId && i.weight === weight);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId && i.weight === weight
            ? {...i, quantity: i.quantity + 1}
            : i,
        );
      }
      return [
        ...prev,
        {
          productId,
          sellerId: product.sellerId,
          weight,
          priceInr: option.priceInr,
          quantity: 1,
        },
      ];
    });
  };

  const updateCartQty = (productId: string, weight: WeightKey, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.weight === weight
            ? {...item, quantity: item.quantity + delta}
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (productId: string, weight: WeightKey) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.weight === weight)));
  };

  const placeOrder = async (details: {
    customerName: string;
    customerPhone: string;
    villageAddress: string;
    paymentMethod: 'upi' | 'cod';
  }): Promise<Order> => {
    const orderNum = 1042 + orders.length;
    const idempotencyKey = generateIdempotencyKey();
    const items = cart.map((c) => {
      const prod = products.find((p) => p.id === c.productId)!;
      const seller = sellers.find((s) => s.id === c.sellerId)!;
      return {
        productId: prod.id,
        productName: prod.name,
        sellerId: seller.id,
        sellerName: seller.name,
        weight: c.weight,
        quantity: c.quantity,
        subtotalInr: c.priceInr * c.quantity,
      };
    });

    const totalInr = items.reduce((acc, i) => acc + i.subtotalInr, 0);
    const nowStr = new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});

    const newOrder: Order = {
      id: `ORD-${orderNum}`,
      customerName: details.customerName,
      customerPhone: details.customerPhone,
      villageAddress: details.villageAddress,
      paymentMethod: details.paymentMethod,
      items,
      totalInr,
      status: 'pending',
      createdAt: nowStr,
      dispatchedToDelivery: false,
      idempotencyKey,
      syncStatus: 'pending_sync',
    };

    const firstSellerId = items[0]?.sellerId || 'usha';
    const newPayment: PaymentTransaction = {
      id: `PAY-${902 + payments.length}`,
      sellerId: firstSellerId,
      date: 'Today',
      orderRef: newOrder.id,
      amountInr: totalInr,
      channel:
        details.paymentMethod === 'upi'
          ? {en: 'BHIM UPI', hi: 'भीम UPI', te: 'BHIM UPI'}
          : {en: 'COD Settlement', hi: 'COD निपटान', te: 'COD సెటిల్‌మెంట్'},
      status: details.paymentMethod === 'upi' ? 'settled' : 'pending',
      idempotencyKey,
      syncStatus: 'pending_sync',
    };

    // Preserve in IndexedDB first, then attempt backend sync
    const savedRecord = await enqueueAndSyncTransaction({
      order: newOrder,
      payment: newPayment,
    });

    setOrders((prev) => {
      if (prev.some((o) => o.idempotencyKey === idempotencyKey)) return prev;
      return [savedRecord.order, ...prev];
    });

    setPayments((prev) => {
      if (prev.some((p) => p.idempotencyKey === idempotencyKey)) return prev;
      return [savedRecord.payment, ...prev];
    });

    setCart([]);
    return savedRecord.order;
  };

  const updateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const shouldDispatch = nextStatus === 'ready' && !order.dispatchedToDelivery;

        if (shouldDispatch) {
          const firstItem = order.items[0];
          const seller = sellers.find((s) => s.id === firstItem?.sellerId);
          const totalWeightKg = order.items.reduce((sum, item) => {
            const w =
              item.weight === '250g'
                ? 0.25
                : item.weight === '500g'
                  ? 0.5
                  : item.weight === '1kg'
                    ? 1
                    : 2;
            return sum + w * item.quantity;
          }, 0);

          const newTask: DeliveryTask = {
            id: `JOB-${505 + deliveryTasks.length}`,
            orderId: order.id,
            pickupLocation: seller
              ? {
                  en: `${seller.name.en} · ${seller.village.en}`,
                  hi: `${seller.name.hi} · ${seller.village.hi}`,
                  te: `${seller.name.te} · ${seller.village.te}`,
                }
              : {
                  en: 'Village Collective Hub',
                  hi: 'ग्राम समूह केंद्र',
                  te: 'గ్రామ సంఘం కేంద్రం',
                },
            dropoffLocation: {
              en: `${order.villageAddress} (${order.customerName})`,
              hi: `${order.villageAddress} (${order.customerName})`,
              te: `${order.villageAddress} (${order.customerName})`,
            },
            distanceKm: 1.4,
            weightKg: Number(totalWeightKg.toFixed(2)),
            payoutInr: Math.max(45, Math.round(totalWeightKg * 30 + 25)),
            recommendedMode: totalWeightKg <= 1 ? 'walking' : totalWeightKg <= 2.5 ? 'bicycle' : 'e_rickshaw',
            itemSummary: firstItem
              ? {
                  en: `${firstItem.quantity}× ${firstItem.weight} ${firstItem.productName.en}`,
                  hi: `${firstItem.quantity}× ${firstItem.weight} ${firstItem.productName.hi}`,
                  te: `${firstItem.quantity}× ${firstItem.weight} ${firstItem.productName.te}`,
                }
              : {en: 'Homemade Goods Pack', hi: 'घरेलू सामान पैकेट', te: 'గ్రామీణ వస్తువుల ప్యాకెట్'},
            status: 'available',
          };

          setDeliveryTasks((tasks) => [newTask, ...tasks]);
        }

        return {
          ...order,
          status: nextStatus,
          dispatchedToDelivery: order.dispatchedToDelivery || nextStatus === 'ready',
        };
      }),
    );
  };

  const toggleInsightPlanned = (insightId: string) => {
    setInsights((prev) =>
      prev.map((ins) => (ins.id === insightId ? {...ins, planned: !ins.planned} : ins)),
    );
  };

  const acceptDeliveryTask = (taskId: string) => {
    setDeliveryTasks((prev) =>
      prev.map((task) => (task.id === taskId ? {...task, status: 'accepted'} : task)),
    );
  };

  const advanceDeliveryTask = (taskId: string, nextStatus: 'picked_up' | 'delivered') => {
    const timeStr = new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
    setDeliveryTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: nextStatus,
              completedAt: nextStatus === 'delivered' ? timeStr : task.completedAt,
            }
          : task,
      ),
    );
  };

  const savePartnerProfile = (profile: DeliveryPartnerProfile) => {
    setPartnerProfile({...profile, registered: true, availableForWork: profile.availableForWork ?? true});
  };

  const togglePartnerAvailability = () => {
    setPartnerProfile((prev) => ({
      ...prev,
      availableForWork: !(prev.availableForWork ?? true),
    }));
  };

  const cartCount = useMemo(() => cart.reduce((acc, i) => acc + i.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((acc, i) => acc + i.priceInr * i.quantity, 0),
    [cart],
  );

  const value: AppContextValue = {
    language,
    setLanguage,
    t: TRANSLATIONS[language],
    portal,
    setPortal,
    highContrast,
    toggleHighContrast: () => setHighContrast((c) => !c),
    darkMode,
    toggleDarkMode: () => setDarkMode((d) => !d),
    textScale,
    setTextScale,
    session,
    loginAsBuyer,
    loginAsExistingSeller,
    registerAndLoginSeller,
    loginAsDeliveryPartner,
    signOut,
    sellers,
    products,
    addSellerProduct,
    toggleProductStock,
    toggleProductListed,
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateCartQty,
    removeFromCart,
    placeOrder,
    orders,
    updateOrderStatus,
    insights,
    toggleInsightPlanned,
    payments,
    deliveryTasks,
    acceptDeliveryTask,
    advanceDeliveryTask,
    partnerProfile,
    savePartnerProfile,
    togglePartnerAvailability,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
