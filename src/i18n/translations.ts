import {Language} from '../types';

export interface LanguageConfig {
  code: Language;
  nativeLabel: string;
  shortLabel: string;
  bcp47: string;
}

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {code: 'en', nativeLabel: 'English', shortLabel: 'EN', bcp47: 'en-IN'},
  {code: 'hi', nativeLabel: 'हिन्दी', shortLabel: 'हिं', bcp47: 'hi-IN'},
  {code: 'te', nativeLabel: 'తెలుగు', shortLabel: 'తె', bcp47: 'te-IN'},
];

export interface TranslationDictionary {
  brandName: string;
  navMarketplace: string;
  navSeller: string;
  navSellerStats: string;
  navSellerOrders: string;
  navSellerProducts: string;
  navSellerSchemes: string;
  navDelivery: string;
  cartButton: string;
  a11yBarLabel: string;
  highContrastToggle: string;
  highContrastOn: string;
  darkModeToggle: string;
  lightModeToggle: string;
  textSizeLabel: string;
  textNormal: string;
  textLarge: string;
  textXLarge: string;
  listenButton: string;
  stopSpeakingButton: string;
  voiceUnavailable: string;

  // Marketplace
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  searchPlaceholder: string;
  voiceSearchBtn: string;
  voiceListening: string;
  voiceQuickTry: string;
  filterSellerLabel: string;
  allSellers: string;
  catAll: string;
  catPickles: string;
  catHandicrafts: string;
  catSpices: string;
  viewCompareBtn: string;
  viewGridBtn: string;
  compareBannerTitle: string;
  compareBannerSubtitle: string;
  colSeller: string;
  colProduct: string;
  colWeight: string;
  colPrice: string;
  colAction: string;
  badgeWomenOwned: string;
  badgeDifferentlyAbled: string;
  selectQuantity: string;
  addToCart: string;
  addedFeedback: string;
  noResultsTitle: string;
  noResultsDesc: string;
  resetFilters: string;
  makerStoryHeading: string;

  // Cart & Checkout
  cartTitle: string;
  cartEmpty: string;
  subtotal: string;
  deliveryFee: string;
  freeDelivery: string;
  totalAmount: string;
  checkoutName: string;
  checkoutPhone: string;
  checkoutAddress: string;
  paymentMethodLabel: string;
  paymentUpi: string;
  paymentCod: string;
  placeOrderBtn: string;
  orderSuccessTitle: string;
  orderSuccessDesc: string;
  continueShopping: string;
  removeItem: string;

  // Seller Dashboard
  sellerPortalTitle: string;
  sellerPortalSubtitle: string;
  activeEnterpriseLabel: string;
  statTotalSales: string;
  statActiveOrders: string;
  statMonthlyEarnings: string;
  ordersSectionTitle: string;
  ordersSectionSubtitle: string;
  statusPending: string;
  statusAccepted: string;
  statusPacking: string;
  statusReady: string;
  btnAccept: string;
  btnPacking: string;
  btnReadyPickup: string;
  dispatchedToDeliveryNote: string;
  aiInsightsTitle: string;
  aiInsightsSubtitle: string;
  markPlanned: string;
  plannedBadge: string;
  paymentsTitle: string;
  paymentsSubtitle: string;
  settledPayouts: string;
  pendingBalance: string;
  bankTransferStatus: string;
  directBankVerified: string;
  colDate: string;
  colOrderRef: string;
  colChannel: string;
  colAmount: string;
  colStatus: string;
  statusSettled: string;
  statusPendingPay: string;
  schemesTitle: string;
  schemesSubtitle: string;
  eligibilityChecklist: string;
  applyAssistanceBtn: string;
  assistanceModalTitle: string;
  assistanceSubmittedTitle: string;
  assistanceSubmittedDesc: string;
  assistanceNotesLabel: string;
  assistanceNotesPlaceholder: string;
  submitAssistanceBtn: string;
  closeModalBtn: string;

  // Delivery Portal
  deliveryPortalTitle: string;
  deliveryPortalSubtitle: string;
  onboardingTitle: string;
  onboardingSubtitle: string;
  partnerNameLabel: string;
  partnerPhoneLabel: string;
  partnerVillageLabel: string;
  workModeLabel: string;
  modeWalking: string;
  modeBicycle: string;
  modeERickshaw: string;
  modePackaging: string;
  specialNeedsToggle: string;
  specialNeedsPrefsLabel: string;
  prefAudioGuidance: string;
  prefNoHeavyLift: string;
  prefMorningHours: string;
  prefGroundPickup: string;
  registerPartnerBtn: string;
  partnerActiveTitle: string;
  editProfileBtn: string;
  taskBoardTitle: string;
  taskBoardSubtitle: string;
  myActiveTasksTitle: string;
  tabAvailableTasks: string;
  tabMyTasks: string;
  pickupFrom: string;
  dropoffTo: string;
  distanceLabel: string;
  weightLabel: string;
  payoutLabel: string;
  acceptJobBtn: string;
  markPickedUpBtn: string;
  markDeliveredBtn: string;
  deliveredComplete: string;
  noTasksAvailable: string;
  noActiveTasks: string;
  totalEarnedToday: string;

  // Login & Role Auth
  loginHeading: string;
  loginSubheading: string;
  roleBuyerTitle: string;
  roleBuyerDesc: string;
  roleSellerTitle: string;
  roleSellerDesc: string;
  sellerExistingTab: string;
  sellerNewTab: string;
  selectSellerAccount: string;
  signInAsBuyerBtn: string;
  signInAsSellerBtn: string;
  createSellerBtn: string;
  enterpriseNameLabel: string;
  villageLabel: string;
  trustBadgeLabel: string;
  storyLabel: string;
  upiLabel: string;
  signOutBtn: string;
  signedInAs: string;
  buyerRoleBadge: string;
  sellerRoleBadge: string;
  deliveryRoleBadge: string;
  roleDeliveryTitle: string;
  roleDeliveryDesc: string;
  signInAsDeliveryBtn: string;

  // Seller Product Listing & Private Stats
  privateStatsNotice: string;
  listProductTitle: string;
  listProductSubtitle: string;
  productNameLabel: string;
  productNamePlaceholder: string;
  productDescLabel: string;
  productDescPlaceholder: string;
  productCategoryLabel: string;
  productPhotoLabel: string;
  uploadPhotoBtn: string;
  changePhotoBtn: string;
  photoHint: string;
  price250gLabel: string;
  price500gLabel: string;
  price1kgLabel: string;
  price2kgLabel: string;
  publishProductBtn: string;
  productListedToast: string;
  myListedProductsTitle: string;
  noListedProducts: string;
  noSellerOrders: string;
  noSellerPayments: string;

  // Amazon-Style Login & Delivery Overall Stats
  amazonSignInTitle: string;
  amazonCreateTitle: string;
  newToPlatformDivider: string;
  createAccountBtn: string;
  alreadyHaveAccount: string;
  signInLink: string;
  passwordPinLabel: string;
  quickDemoLabel: string;
  statTotalDeliveries: string;
  statLifetimeEarnings: string;
  statDistanceCovered: string;
  statPartnerRating: string;
  tabCompletedHistory: string;
  filterAllTasks: string;
  filterMyRole: string;
  filterLightOnly: string;
  availabilityLabel: string;
  statusAvailableWork: string;
  statusOnBreak: string;
  payoutSettledUpi: string;
  completedTasksEmpty: string;

  // Seller Unlist & Out of Stock
  statusInStock: string;
  statusOutOfStock: string;
  statusUnlisted: string;
  markOutOfStockBtn: string;
  markInStockBtn: string;
  unlistProductBtn: string;
  relistProductBtn: string;

  // Front Page & Crowd Hero
  backToHomeBtn: string;
  frontNavHowItWorks: string;
  frontNavBuyers: string;
  frontNavSellers: string;
  frontNavDelivery: string;
  frontHeroKicker: string;
  frontHeadlinePart1: string;
  frontHeadlineJoin: string;
  frontHeadlinePart2: string;
  frontHeroLead: string;
  frontPrimaryCta: string;
  frontSecondaryCta: string;
  frontGistHeading: string;
  frontGistSubheading: string;
  frontPillar1Title: string;
  frontPillar1Desc: string;
  frontPillar2Title: string;
  frontPillar2Desc: string;
  frontPillar3Title: string;
  frontPillar3Desc: string;
  frontOpenRoleBtn: string;

  // Corbel Analytics Stats
  statsPeriodLabel: string;
  statsScopeAll: string;
  statsScopeUpi: string;
  statsScopeCod: string;
  statsListedProducts: string;
  statsScoreTitle: string;
  statsScoreHeadline: string;
  statsScoreSummary: string;
  statsMonthlySalesChart: string;
  statsWeeklyHeatmap: string;
  statsHeatmapOrdersUnit: string;
  statsDonutPayoutTitle: string;
  statsViewOrders: string;
  statsManageProducts: string;
  statsViewPayments: string;
  delivPeriodLabel: string;
  delivScopeAll: string;
  delivScopeActive: string;
  delivScopeHistory: string;
  delivScoreTitle: string;
  delivScoreHeadline: string;
  delivScoreSummary: string;
  delivChartTitle: string;
  delivHeatmapTitle: string;
  delivHeatmapUnit: string;
  delivDonutTitle: string;

  // Failure Path & Recovery
  offlineBadge: string;
  onlineBadge: string;
  offlineNoticeTitle: string;
  offlineNoticeDesc: string;
  restoredNoticeTitle: string;
  restoredNoticeDesc: string;
  syncSuccessNotice: string;
  syncFailedNoticeTitle: string;
  syncStatusPending: string;
  syncStatusSyncing: string;
  syncStatusSynced: string;
  syncStatusFailed: string;
  retrySyncBtn: string;
  syncAllBtn: string;
  pendingQueueLabel: string;
  orderSavedOfflineTitle: string;
  orderSavedOfflineDesc: string;
  orderSyncFailedTitle: string;
  orderSyncFailedDesc: string;
  recentSyncActivityTitle: string;
  idempotencyKeyLabel: string;
  aiVoiceErrorDesc: string;
  aiVoiceCheckoutBtn: string;
  aiVoiceUncertainWarning: string;
  aiManualFallbackHint: string;
  voiceTranscribing: string;
  voiceErrPermission: string;
  voiceErrNoMic: string;
  voiceErrNoSpeech: string;
  voiceErrMissingKey: string;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brandName: 'Udyamika',
    navMarketplace: 'Marketplace',
    navSeller: 'Seller Hub',
    navSellerStats: 'Stats',
    navSellerOrders: 'Orders & Payments',
    navSellerProducts: 'Products',
    navSellerSchemes: 'Schemes',
    navDelivery: 'Delivery',
    cartButton: 'Cart',
    a11yBarLabel: 'Accessibility Tools',
    highContrastToggle: 'High Contrast',
    highContrastOn: 'High Contrast On',
    darkModeToggle: 'Dark Mode',
    lightModeToggle: 'Light Mode',
    textSizeLabel: 'Text Size',
    textNormal: 'A',
    textLarge: 'A+',
    textXLarge: 'A++',
    listenButton: 'Listen',
    stopSpeakingButton: 'Stop',
    voiceUnavailable: 'Voice input is unavailable in this browser. Try a quick search word below.',

    heroKicker: 'Direct from Rural Women & Differently-Abled Makers',
    heroTitle: 'Honest village goods, fair prices for every kitchen',
    heroSubtitle:
      'Compare local makers side-by-side, listen to product stories in your language, and support inclusive neighborhood delivery.',
    heroPrimaryCta: 'Compare Pickles & Goods',
    heroSecondaryCta: 'Become a Delivery Partner',
    searchPlaceholder: 'Search pickle, mango, bamboo, or seller name...',
    voiceSearchBtn: 'Voice Search',
    voiceListening: 'Listening...',
    voiceQuickTry: 'Try searching:',
    filterSellerLabel: 'Filter by Local Seller',
    allSellers: 'All Local Sellers',
    catAll: 'All Goods',
    catPickles: 'Pickles',
    catHandicrafts: 'Handicrafts',
    catSpices: 'Papad & Spices',
    viewCompareBtn: 'Seller Comparison',
    viewGridBtn: 'Card Grid',
    compareBannerTitle: 'Seller-Centric Product Comparison',
    compareBannerSubtitle:
      'Transparent prices and pack weights across verified local makers. Pick any weight to add to your cart.',
    colSeller: 'Local Maker & Trust Badge',
    colProduct: 'Product',
    colWeight: 'Pack Weight',
    colPrice: 'Price',
    colAction: 'Order',
    badgeWomenOwned: 'Women-Owned Rural Enterprise',
    badgeDifferentlyAbled: 'Differently-Abled Artisan',
    selectQuantity: 'Select Weight',
    addToCart: 'Add to Cart',
    addedFeedback: 'Added',
    noResultsTitle: 'No matching items found',
    noResultsDesc: 'Clear your search or switch seller filters to view all local homemade products.',
    resetFilters: 'Show All Products',
    makerStoryHeading: 'Maker Story',

    cartTitle: 'Your Market Basket',
    cartEmpty: 'Your basket is empty. Add homemade pickles or crafts to begin.',
    subtotal: 'Items Subtotal',
    deliveryFee: 'Hyperlocal Delivery',
    freeDelivery: 'Free (Local Collective)',
    totalAmount: 'Total Payable',
    checkoutName: 'Your Full Name',
    checkoutPhone: 'Mobile Number (10 digits)',
    checkoutAddress: 'House / Street / Village Landmark',
    paymentMethodLabel: 'Payment Option',
    paymentUpi: 'UPI (BHIM / PhonePe / GPay)',
    paymentCod: 'Cash on Delivery',
    placeOrderBtn: 'Confirm Order',
    orderSuccessTitle: 'Order Confirmed & Sent to Seller',
    orderSuccessDesc: 'Switch to Seller Hub to accept, pack, and dispatch this order for local delivery.',
    continueShopping: 'Back to Marketplace',
    removeItem: 'Remove',

    sellerPortalTitle: 'Seller & Collective Dashboard',
    sellerPortalSubtitle:
      'Manage incoming orders, inspect AI demand tips, track bank payouts, and apply for grants.',
    activeEnterpriseLabel: 'Active Kitchen / Workshop',
    statTotalSales: 'Total Sales',
    statActiveOrders: 'Active Orders',
    statMonthlyEarnings: 'Monthly Earnings',
    ordersSectionTitle: 'Incoming Orders',
    ordersSectionSubtitle: 'Tap a large status button to update customers and dispatch local riders.',
    statusPending: 'New Order',
    statusAccepted: 'Accepted',
    statusPacking: 'Packing',
    statusReady: 'Ready for Pickup',
    btnAccept: 'Accept',
    btnPacking: 'Packing',
    btnReadyPickup: 'Ready for Pickup',
    dispatchedToDeliveryNote: 'Ready — Assigned to Delivery Network',
    aiInsightsTitle: 'AI Predictions & Scope of Improvement',
    aiInsightsSubtitle: 'Simple demand forecasts and packaging suggestions tailored for your goods.',
    markPlanned: 'Mark as Planned',
    plannedBadge: 'Planned',
    paymentsTitle: 'Payments & Bank Payout Tracker',
    paymentsSubtitle: 'Zero hidden fees. Direct settlement to your verified bank or UPI account.',
    settledPayouts: 'Settled Payouts',
    pendingBalance: 'Pending Balance',
    bankTransferStatus: 'Transfer Status',
    directBankVerified: 'Direct Bank / UPI Active',
    colDate: 'Date',
    colOrderRef: 'Order Ref',
    colChannel: 'Method',
    colAmount: 'Amount',
    colStatus: 'Status',
    statusSettled: 'Settled',
    statusPendingPay: 'Processing',
    schemesTitle: 'Government Schemes & Grants Hub',
    schemesSubtitle:
      'Check your eligibility and request free form-filling assistance from our village coordinators.',
    eligibilityChecklist: 'Eligibility Checklist',
    applyAssistanceBtn: 'Apply / Get Assistance',
    assistanceModalTitle: 'Request Scheme Assistance',
    assistanceSubmittedTitle: 'Assistance Request Sent',
    assistanceSubmittedDesc:
      'A local Udyamika field coordinator will call you within 24 hours to complete your paperwork in your preferred language.',
    assistanceNotesLabel: 'Any questions or support needed? (Optional)',
    assistanceNotesPlaceholder: 'Example: Need help with Aadhaar bank linking or quote copy...',
    submitAssistanceBtn: 'Submit Assistance Request',
    closeModalBtn: 'Close',

    deliveryPortalTitle: 'Hyperlocal Delivery & Gig Network',
    deliveryPortalSubtitle:
      'Flexible local work for unemployed youth and differently-abled partners using walking, bicycle, or e-rickshaw.',
    onboardingTitle: 'Partner Onboarding',
    onboardingSubtitle: 'Quick registration with accessible work preferences and instant daily payouts.',
    partnerNameLabel: 'Full Name',
    partnerPhoneLabel: 'Mobile Number',
    partnerVillageLabel: 'Home Village / Ward',
    workModeLabel: 'Preferred Work Role',
    modeWalking: 'Walking (Within 1 km)',
    modeBicycle: 'Bicycle (1–4 km)',
    modeERickshaw: 'E-Rickshaw (Bulk)',
    modePackaging: 'Home Packaging Assist',
    specialNeedsToggle: 'I am a differently-abled partner or prefer accessible tasks',
    specialNeedsPrefsLabel: 'Choose Helpful Accommodations',
    prefAudioGuidance: 'Step-by-step Audio Voice Guidance',
    prefNoHeavyLift: 'Light Packages Only (Under 2 kg)',
    prefMorningHours: 'Daytime / Morning Shifts Only',
    prefGroundPickup: 'Ground-Level Curbside Pickup',
    registerPartnerBtn: 'Activate Delivery Partner ID',
    partnerActiveTitle: 'Active Partner Profile',
    editProfileBtn: 'Edit Preferences',
    taskBoardTitle: 'Local Task Board',
    taskBoardSubtitle: 'Accept nearby pickup jobs from village kitchens and earn instant UPI payouts.',
    myActiveTasksTitle: 'My Active Jobs',
    tabAvailableTasks: 'Available Tasks',
    tabMyTasks: 'My Active Jobs',
    pickupFrom: 'Pickup',
    dropoffTo: 'Drop-off',
    distanceLabel: 'Distance',
    weightLabel: 'Weight',
    payoutLabel: 'Instant Payout',
    acceptJobBtn: 'Accept Job',
    markPickedUpBtn: 'Mark Picked Up',
    markDeliveredBtn: 'Mark Delivered',
    deliveredComplete: 'Delivered & Paid',
    noTasksAvailable: 'All nearby tasks have been claimed. Mark an order Ready in Seller Hub to create a new job!',
    noActiveTasks: 'No active jobs yet. Tap "Accept Job" on any task in the Available Tasks tab.',
    totalEarnedToday: 'Earned This Session',

    loginHeading: 'Sign in to Udyamika',
    loginSubheading: 'Select your account role — Buyer, Seller, or Delivery Partner.',
    roleBuyerTitle: 'I am a Buyer',
    roleBuyerDesc: 'Compare homemade pickles, crafts & spices from local makers and order to your door.',
    roleSellerTitle: 'I am a Seller',
    roleSellerDesc: 'List your products with photos, manage your own orders, and view your private store statistics.',
    sellerExistingTab: 'Existing Seller',
    sellerNewTab: 'New Seller Account',
    selectSellerAccount: 'Select Your Enterprise Account',
    signInAsBuyerBtn: 'Continue as Buyer',
    signInAsSellerBtn: 'Sign In to My Seller Hub',
    createSellerBtn: 'Create Seller Account & Open Hub',
    enterpriseNameLabel: 'Seller / Enterprise Name',
    villageLabel: 'Village & State',
    trustBadgeLabel: 'Enterprise Badge',
    storyLabel: 'Short Maker Story',
    upiLabel: 'UPI ID for Direct Payouts',
    signOutBtn: 'Switch Account',
    signedInAs: 'Signed in:',
    buyerRoleBadge: 'Buyer',
    sellerRoleBadge: 'Seller',
    deliveryRoleBadge: 'Delivery Partner',
    roleDeliveryTitle: 'I am a Delivery Partner',
    roleDeliveryDesc: 'Accept nearby village pickup tasks by walking, bicycle, or e-rickshaw and earn instant payouts.',
    signInAsDeliveryBtn: 'Sign In as Delivery Partner',

    privateStatsNotice: 'Private Store View — Showing statistics, orders, and payouts exclusively for your account.',
    listProductTitle: 'List a New Product',
    listProductSubtitle: 'Upload your own product photo, set pack weights and prices, and publish directly to the marketplace.',
    productNameLabel: 'Product Name',
    productNamePlaceholder: 'Example: Homemade Garlic Pickle',
    productDescLabel: 'Short Description',
    productDescPlaceholder: 'Ingredients, taste, and how it is prepared...',
    productCategoryLabel: 'Category',
    productPhotoLabel: 'Your Product Photo',
    uploadPhotoBtn: 'Upload Product Photo',
    changePhotoBtn: 'Change Photo',
    photoHint: 'Choose a clear photo from your phone or computer (JPG/PNG).',
    price250gLabel: '250g Price (₹)',
    price500gLabel: '500g Price (₹)',
    price1kgLabel: '1 kg Price (₹)',
    price2kgLabel: '2 kg Price (₹)',
    publishProductBtn: 'Publish Product to Marketplace',
    productListedToast: 'Your product is now live in the Marketplace!',
    myListedProductsTitle: 'My Listed Products',
    noListedProducts: 'You have not listed any products yet. Use the form above to add your first item.',
    noSellerOrders: 'No incoming orders yet for your store.',
    noSellerPayments: 'No payout transactions recorded yet for your account.',

    amazonSignInTitle: 'Sign in',
    amazonCreateTitle: 'Create account',
    newToPlatformDivider: 'New to Udyamika?',
    createAccountBtn: 'Create your Udyamika account',
    alreadyHaveAccount: 'Already have an account?',
    signInLink: 'Sign in',
    passwordPinLabel: '4-Digit PIN or Password',
    quickDemoLabel: 'Demo Account',
    statTotalDeliveries: 'Total Deliveries',
    statLifetimeEarnings: 'Overall Earnings',
    statDistanceCovered: 'Distance Covered',
    statPartnerRating: 'Partner Rating',
    tabCompletedHistory: 'Completed',
    filterAllTasks: 'All Nearby',
    filterMyRole: 'Matched to My Role',
    filterLightOnly: 'Light Only (≤ 2 kg)',
    availabilityLabel: 'Duty Status',
    statusAvailableWork: 'Available for Jobs',
    statusOnBreak: 'On Break',
    payoutSettledUpi: 'Instant UPI Credited',
    completedTasksEmpty: 'No completed deliveries yet in this session. Mark an active job as Delivered to track it here.',

    statusInStock: 'In Stock',
    statusOutOfStock: 'Out of Stock',
    statusUnlisted: 'Unlisted',
    markOutOfStockBtn: 'Mark Out of Stock',
    markInStockBtn: 'Mark In Stock',
    unlistProductBtn: 'Unlist',
    relistProductBtn: 'Re-list',

    backToHomeBtn: 'Home',
    frontNavHowItWorks: 'How it works',
    frontNavBuyers: 'For Buyers',
    frontNavSellers: 'For Sellers',
    frontNavDelivery: 'Delivery Network',
    frontHeroKicker: 'Inclusive Hyperlocal Commerce',
    frontHeadlinePart1: 'Village makers',
    frontHeadlineJoin: 'who',
    frontHeadlinePart2: 'reach every home.',
    frontHeroLead:
      'Udyamika connects rural women-owned kitchens and differently-abled artisans directly with neighborhood buyers—with transparent seller comparisons, accessible multilingual tools, and fair local gig delivery.',
    frontPrimaryCta: 'Get started — Sign in or join free',
    frontSecondaryCta: 'Explore how Udyamika works',
    frontGistHeading: 'One inclusive marketplace built for buyers, rural makers, and local riders',
    frontGistSubheading:
      'Built for low-bandwidth villages and inclusive communities—combining voice accessibility, direct UPI settlements, and offline-safe order syncing.',
    frontPillar1Title: 'Voice & Multilingual Access',
    frontPillar1Desc:
      'Search products and fill checkout details using your voice in English, Hindi, or Telugu—with high-contrast themes and A+ / A++ text sizing.',
    frontPillar2Title: 'Direct UPI & Zero-Fee Settlements',
    frontPillar2Desc:
      'Accept orders with transparent BHIM UPI and COD tracking, instant stock toggles, and real-time analytics directly for your enterprise.',
    frontPillar3Title: 'Offline-Safe Sync & Smart Dispatch',
    frontPillar3Desc:
      'Confirmed transactions stay preserved on your device during network drops, synchronize automatically without duplicates, and dispatch local pickups.',
    frontOpenRoleBtn: 'Continue to Sign In',

    statsPeriodLabel: 'Last 12 months · Live store data',
    statsScopeAll: 'All channels',
    statsScopeUpi: 'UPI Direct',
    statsScopeCod: 'Cash on Delivery',
    statsListedProducts: 'Listed Products',
    statsScoreTitle: 'Store health score',
    statsScoreHeadline: 'Steady neighborhood demand',
    statsScoreSummary: 'On-time dispatch and verified maker quality keep repeat local buyers returning.',
    statsMonthlySalesChart: 'Monthly sales',
    statsWeeklyHeatmap: 'Order & packing cadence',
    statsHeatmapOrdersUnit: 'orders',
    statsDonutPayoutTitle: 'Payout & balance split',
    statsViewOrders: 'View orders',
    statsManageProducts: 'Manage catalog',
    statsViewPayments: 'View payouts',
    delivPeriodLabel: 'Active cycle · Local delivery network',
    delivScopeAll: 'All gigs',
    delivScopeActive: 'Active tasks',
    delivScopeHistory: 'Completed',
    delivScoreTitle: 'Partner reliability',
    delivScoreHeadline: 'Top neighborhood rating',
    delivScoreSummary: 'Prompt doorstep handoffs and careful parcel handling unlock priority pickups.',
    delivChartTitle: 'Weekly gig payouts',
    delivHeatmapTitle: 'Peak delivery windows',
    delivHeatmapUnit: 'trips',
    delivDonutTitle: 'Trips by task mode',

    offlineBadge: 'Offline',
    onlineBadge: 'Online',
    offlineNoticeTitle: 'No internet connection — Offline mode active',
    offlineNoticeDesc:
      'You can continue entering orders. Confirmed transactions are saved safely on this device and marked Pending Sync.',
    restoredNoticeTitle: 'Internet connection restored',
    restoredNoticeDesc: 'Checking and synchronizing saved transactions automatically.',
    syncSuccessNotice: 'All pending transactions synced with the server.',
    syncFailedNoticeTitle: 'Server unavailable — Transaction kept safely on device',
    syncStatusPending: 'Pending Sync',
    syncStatusSyncing: 'Syncing',
    syncStatusSynced: 'Synced',
    syncStatusFailed: 'Sync Failed',
    retrySyncBtn: 'Retry Sync',
    syncAllBtn: 'Sync Pending',
    pendingQueueLabel: 'Saved locally',
    orderSavedOfflineTitle: 'Order Saved Offline (Pending Sync)',
    orderSavedOfflineDesc:
      'Your internet is disconnected. Your order is safely preserved on this device and will sync automatically when connectivity returns.',
    orderSyncFailedTitle: 'Saved Locally — Backend Sync Failed',
    orderSyncFailedDesc:
      'The server could not confirm your order right now. Your transaction is safely preserved with its unique key—nothing was lost. Tap Retry Sync when ready.',
    recentSyncActivityTitle: 'Transaction Sync Status',
    idempotencyKeyLabel: 'Sync Key',
    aiVoiceErrorDesc:
      'Voice recognition could not understand clearly or is unavailable. Your typed text was kept—please type or edit manually.',
    aiVoiceCheckoutBtn: 'Voice Fill Details',
    aiVoiceUncertainWarning:
      'Voice details need your review before confirming. Uncertain voice input is never saved automatically.',
    aiManualFallbackHint: 'You can edit any field below manually before confirming.',
    voiceTranscribing: 'Transcribing voice...',
    voiceErrPermission:
      'Microphone access was blocked. Please allow microphone permission in your browser or type manually.',
    voiceErrNoMic: 'No microphone was detected on this device. Please type manually.',
    voiceErrNoSpeech: 'No speech was heard. Please tap the mic and speak clearly, or type manually.',
    voiceErrMissingKey:
      'Built-in browser dictation is unavailable here. Open http://localhost:3000 in Chrome/Safari or set GEMINI_API_KEY in .env.local for microphone transcription.',
  },
  hi: {
    brandName: 'उद्यमिका',
    navMarketplace: 'बाज़ार',
    navSeller: 'विक्रेता केंद्र',
    navSellerStats: 'आंकड़े',
    navSellerOrders: 'ऑर्डर और भुगतान',
    navSellerProducts: 'उत्पाद',
    navSellerSchemes: 'योजनाएँ',
    navDelivery: 'डिलीवरी',
    cartButton: 'टोकरी',
    a11yBarLabel: 'सुगम्यता उपकरण',
    highContrastToggle: 'उच्च कंट्रास्ट',
    highContrastOn: 'उच्च कंट्रास्ट चालू',
    darkModeToggle: 'डार्क मोड',
    lightModeToggle: 'लाइट मोड',
    textSizeLabel: 'अक्षर आकार',
    textNormal: 'अ',
    textLarge: 'अ+',
    textXLarge: 'अ++',
    listenButton: 'सुनें',
    stopSpeakingButton: 'रोकें',
    voiceUnavailable: 'इस ब्राउज़र में वॉइस खोज उपलब्ध नहीं है। नीचे दिए गए शब्द चुनें।',

    heroKicker: 'ग्रामीण महिलाओं और दिव्यांग कारीगरों से सीधे',
    heroTitle: 'शुद्ध गाँव के उत्पाद, हर रसोई के लिए सही दाम',
    heroSubtitle:
      'स्थानीय विक्रेताओं की तुलना करें, अपनी भाषा में उत्पाद की कहानी सुनें, और समावेशी स्थानीय डिलीवरी का समर्थन करें।',
    heroPrimaryCta: 'अचार और उत्पाद तुलना करें',
    heroSecondaryCta: 'डिलीवरी साथी बनें',
    searchPlaceholder: 'अचार, आम, बांस या विक्रेता का नाम खोजें...',
    voiceSearchBtn: 'बोलकर खोजें',
    voiceListening: 'सुन रहे हैं...',
    voiceQuickTry: 'खोज कर देखें:',
    filterSellerLabel: 'स्थानीय विक्रेता चुनें',
    allSellers: 'सभी स्थानीय विक्रेता',
    catAll: 'सभी उत्पाद',
    catPickles: 'अचार',
    catHandicrafts: 'हस्तशिल्प',
    catSpices: 'पापड़ और मसाले',
    viewCompareBtn: 'विक्रेता तुलना',
    viewGridBtn: 'कार्ड दृश्य',
    compareBannerTitle: 'विक्रेता-केंद्रित उत्पाद तुलना',
    compareBannerSubtitle:
      'सत्यापित स्थानीय निर्माताओं के स्पष्ट दाम और पैक वज़न। कार्ट में जोड़ने के लिए वज़न चुनें।',
    colSeller: 'स्थानीय निर्माता और बैज',
    colProduct: 'उत्पाद',
    colWeight: 'पैक वज़न',
    colPrice: 'कीमत',
    colAction: 'ऑर्डर',
    badgeWomenOwned: 'महिला-स्वामित्व ग्रामीण उद्यम',
    badgeDifferentlyAbled: 'दिव्यांग कारीगर',
    selectQuantity: 'वज़न चुनें',
    addToCart: 'टोकरी में डालें',
    addedFeedback: 'जोड़ा गया',
    noResultsTitle: 'कोई उत्पाद नहीं मिला',
    noResultsDesc: 'सभी स्थानीय घर-बने उत्पाद देखने के लिए खोज या फ़िल्टर हटाएँ।',
    resetFilters: 'सभी उत्पाद दिखाएँ',
    makerStoryHeading: 'निर्माता की कहानी',

    cartTitle: 'आपकी बाज़ार टोकरी',
    cartEmpty: 'आपकी टोकरी खाली है। शुरू करने के लिए घर का बना अचार या हस्तशिल्प जोड़ें।',
    subtotal: 'सामान का कुल मूल्य',
    deliveryFee: 'स्थानीय डिलीवरी',
    freeDelivery: 'मुफ़्त (ग्रामीण समूह)',
    totalAmount: 'कुल देय राशि',
    checkoutName: 'आपका पूरा नाम',
    checkoutPhone: 'मोबाइल नंबर (10 अंक)',
    checkoutAddress: 'मकान / गली / गाँव का पता',
    paymentMethodLabel: 'भुगतान का तरीका',
    paymentUpi: 'UPI (भीम / फोनपे / जीपे)',
    paymentCod: 'डिलीवरी पर नकद (COD)',
    placeOrderBtn: 'ऑर्डर पक्का करें',
    orderSuccessTitle: 'ऑर्डर पक्का हुआ और विक्रेता को भेजा गया',
    orderSuccessDesc: 'ऑर्डर स्वीकार करने, पैक करने और डिलीवरी पर भेजने के लिए विक्रेता केंद्र खोलें।',
    continueShopping: 'बाज़ार पर लौटें',
    removeItem: 'हटाएँ',

    sellerPortalTitle: 'विक्रेता एवं समूह डैशबोर्ड',
    sellerPortalSubtitle:
      'नए ऑर्डर संभालें, AI मांग सुझाव देखें, बैंक भुगतान ट्रैक करें और सरकारी योजनाओं के लिए आवेदन करें।',
    activeEnterpriseLabel: 'सक्रिय रसोई / कार्यशाला',
    statTotalSales: 'कुल बिक्री',
    statActiveOrders: 'सक्रिय ऑर्डर',
    statMonthlyEarnings: 'मासिक कमाई',
    ordersSectionTitle: 'नए ऑर्डर प्रबंधन',
    ordersSectionSubtitle: 'ग्राहक को अपडेट करने और डिलीवरी साथी बुलाने के लिए बड़े बटन दबाएँ।',
    statusPending: 'नया ऑर्डर',
    statusAccepted: 'स्वीकृत',
    statusPacking: 'पैकिंग जारी',
    statusReady: 'पिकअप के लिए तैयार',
    btnAccept: 'स्वीकार करें',
    btnPacking: 'पैकिंग करें',
    btnReadyPickup: 'पिकअप तैयार',
    dispatchedToDeliveryNote: 'तैयार — डिलीवरी नेटवर्क को भेजा गया',
    aiInsightsTitle: 'AI भविष्यवाणी और सुधार के अवसर',
    aiInsightsSubtitle: 'आपके उत्पादों के लिए सरल मांग अनुमान और पैकिंग सुझाव।',
    markPlanned: 'योजना में जोड़ें',
    plannedBadge: 'योजनाबद्ध',
    paymentsTitle: 'भुगतान और बैंक ट्रांसफ़र ट्रैकर',
    paymentsSubtitle: 'कोई छिपा शुल्क नहीं। सीधे आपके बैंक या UPI खाते में भुगतान।',
    settledPayouts: 'पूर्ण भुगतान',
    pendingBalance: 'बकाया राशि',
    bankTransferStatus: 'ट्रांसफ़र स्थिति',
    directBankVerified: 'बैंक / UPI सक्रिय',
    colDate: 'तिथि',
    colOrderRef: 'ऑर्डर नंबर',
    colChannel: 'माध्यम',
    colAmount: 'राशि',
    colStatus: 'स्थिति',
    statusSettled: 'प्राप्त',
    statusPendingPay: 'प्रक्रिया में',
    schemesTitle: 'सरकारी योजनाएँ और अनुदान केंद्र',
    schemesSubtitle:
      'अपनी पात्रता जांचें और हमारे ग्राम समन्वयक से मुफ़्त आवेदन सहायता प्राप्त करें।',
    eligibilityChecklist: 'पात्रता जांच सूची',
    applyAssistanceBtn: 'आवेदन / सहायता लें',
    assistanceModalTitle: 'योजना सहायता अनुरोध',
    assistanceSubmittedTitle: 'सहायता अनुरोध भेजा गया',
    assistanceSubmittedDesc:
      'हमारे स्थानीय उद्यमिका समन्वयक 24 घंटे के भीतर आपकी भाषा में फ़ॉर्म भरने के लिए कॉल करेंगे।',
    assistanceNotesLabel: 'कोई प्रश्न या आवश्यक मदद? (वैकल्पिक)',
    assistanceNotesPlaceholder: 'उदाहरण: आधार बैंक लिंकिंग या कोटेशन में मदद चाहिए...',
    submitAssistanceBtn: 'सहायता अनुरोध भेजें',
    closeModalBtn: 'बंद करें',

    deliveryPortalTitle: 'हाइपरलोकल डिलीवरी एवं रोज़गार नेटवर्क',
    deliveryPortalSubtitle:
      'बेरोज़गार युवाओं और दिव्यांग साथियों के लिए पैदल, साइकिल या ई-रिक्शा द्वारा लचीला स्थानीय काम।',
    onboardingTitle: 'साथी पंजीकरण',
    onboardingSubtitle: 'सुगम कार्य विकल्पों और तुरंत दैनिक भुगतान के साथ आसान पंजीकरण।',
    partnerNameLabel: 'पूरा नाम',
    partnerPhoneLabel: 'मोबाइल नंबर',
    partnerVillageLabel: 'गाँव / वार्ड',
    workModeLabel: 'पसंदीदा कार्य भूमिका',
    modeWalking: 'पैदल (1 किमी तक)',
    modeBicycle: 'साइकिल (1–4 किमी)',
    modeERickshaw: 'ई-रिक्शा (भारी सामान)',
    modePackaging: 'घर से पैकिंग सहायता',
    specialNeedsToggle: 'मैं एक दिव्यांग साथी हूँ या सुगम कार्य पसंद करता/करती हूँ',
    specialNeedsPrefsLabel: 'सहायक सुविधाएँ चुनें',
    prefAudioGuidance: 'बोलकर रास्ता और निर्देश मार्गदर्शन',
    prefNoHeavyLift: 'केवल हल्के पैकेट (2 किग्रा से कम)',
    prefMorningHours: 'केवल दिन / सुबह की शिफ़्ट',
    prefGroundPickup: 'सीधे मुख्य द्वार से पिकअप',
    registerPartnerBtn: 'डिलीवरी साथी आईडी सक्रिय करें',
    partnerActiveTitle: 'सक्रिय साथी प्रोफ़ाइल',
    editProfileBtn: 'प्राथमिकताएँ बदलें',
    taskBoardTitle: 'स्थानीय कार्य बोर्ड',
    taskBoardSubtitle: 'पास की रसोई से पिकअप कार्य स्वीकार करें और तुरंत UPI भुगतान पाएँ।',
    myActiveTasksTitle: 'मेरे सक्रिय कार्य',
    tabAvailableTasks: 'उपलब्ध कार्य',
    tabMyTasks: 'मेरे कार्य',
    pickupFrom: 'पिकअप स्थान',
    dropoffTo: 'डिलीवरी स्थान',
    distanceLabel: 'दूरी',
    weightLabel: 'वज़न',
    payoutLabel: 'तुरंत भुगतान',
    acceptJobBtn: 'कार्य स्वीकार करें',
    markPickedUpBtn: 'सामान उठाया',
    markDeliveredBtn: 'डिलीवर हुआ',
    deliveredComplete: 'डिलीवर और भुगतान पूर्ण',
    noTasksAvailable: 'पास के सभी कार्य ले लिए गए हैं। नया कार्य बनाने के लिए विक्रेता केंद्र में ऑर्डर तैयार करें!',
    noActiveTasks: 'अभी कोई सक्रिय कार्य नहीं है। उपलब्ध कार्य से कोई काम स्वीकार करें।',
    totalEarnedToday: 'आज की कमाई',

    loginHeading: 'उद्यमिका में लॉगिन करें',
    loginSubheading: 'अपनी खाता भूमिका चुनें — खरीदार, विक्रेता, या डिलीवरी साथी।',
    roleBuyerTitle: 'मैं खरीदार हूँ',
    roleBuyerDesc: 'स्थानीय निर्माताओं के घर-बने अचार, हस्तशिल्प और मसालों की तुलना करें और ऑर्डर करें।',
    roleSellerTitle: 'मैं विक्रेता हूँ',
    roleSellerDesc: 'अपनी फ़ोटो के साथ उत्पाद सूचीबद्ध करें, ऑर्डर संभालें और केवल अपने स्टोर के आंकड़े देखें।',
    sellerExistingTab: 'मौजूदा विक्रेता',
    sellerNewTab: 'नया विक्रेता खाता',
    selectSellerAccount: 'अपना उद्यम खाता चुनें',
    signInAsBuyerBtn: 'खरीदार के रूप में आगे बढ़ें',
    signInAsSellerBtn: 'मेरे विक्रेता केंद्र में लॉगिन करें',
    createSellerBtn: 'विक्रेता खाता बनाएँ और खोलें',
    enterpriseNameLabel: 'विक्रेता / उद्यम का नाम',
    villageLabel: 'गाँव और राज्य',
    trustBadgeLabel: 'उद्यम पहचान बैज',
    storyLabel: 'निर्माता की संक्षिप्त कहानी',
    upiLabel: 'सीधे भुगतान के लिए UPI आईडी',
    signOutBtn: 'खाता बदलें',
    signedInAs: 'लॉगिन:',
    buyerRoleBadge: 'खरीदार',
    sellerRoleBadge: 'विक्रेता',
    deliveryRoleBadge: 'डिलीवरी साथी',
    roleDeliveryTitle: 'मैं डिलीवरी साथी हूँ',
    roleDeliveryDesc: 'पैदल, साइकिल या ई-रिक्शा से पास के गाँव के पिकअप कार्य स्वीकार करें और तुरंत कमाई करें।',
    signInAsDeliveryBtn: 'डिलीवरी साथी के रूप में लॉगिन करें',

    privateStatsNotice: 'निजी स्टोर दृश्य — केवल आपके खाते की बिक्री, ऑर्डर और भुगतान दिखाए जा रहे हैं।',
    listProductTitle: 'नया उत्पाद सूचीबद्ध करें',
    listProductSubtitle: 'अपने उत्पाद की फ़ोटो अपलोड करें, वज़न और दाम तय करें और सीधे बाज़ार में प्रकाशित करें।',
    productNameLabel: 'उत्पाद का नाम',
    productNamePlaceholder: 'उदाहरण: घर का बना लहसुन अचार',
    productDescLabel: 'संक्षिप्त विवरण',
    productDescPlaceholder: 'सामग्री, स्वाद और बनाने का तरीका लिखें...',
    productCategoryLabel: 'श्रेणी',
    productPhotoLabel: 'उत्पाद की अपनी फ़ोटो',
    uploadPhotoBtn: 'उत्पाद फ़ोटो अपलोड करें',
    changePhotoBtn: 'फ़ोटो बदलें',
    photoHint: 'अपने फ़ोन या कंप्यूटर से साफ़ फ़ोटो चुनें (JPG/PNG)।',
    price250gLabel: '250 ग्राम दाम (₹)',
    price500gLabel: '500 ग्राम दाम (₹)',
    price1kgLabel: '1 किग्रा दाम (₹)',
    price2kgLabel: '2 किग्रा दाम (₹)',
    publishProductBtn: 'बाज़ार में उत्पाद प्रकाशित करें',
    productListedToast: 'आपका उत्पाद अब बाज़ार में लाइव है!',
    myListedProductsTitle: 'मेरे सूचीबद्ध उत्पाद',
    noListedProducts: 'आपने अभी कोई उत्पाद सूचीबद्ध नहीं किया है। ऊपर दिए फ़ॉर्म से पहला उत्पाद जोड़ें।',
    noSellerOrders: 'आपके स्टोर के लिए अभी कोई नया ऑर्डर नहीं है।',
    noSellerPayments: 'आपके खाते के लिए अभी कोई भुगतान लेनदेन दर्ज नहीं है।',

    amazonSignInTitle: 'साइन इन करें',
    amazonCreateTitle: 'नया खाता बनाएँ',
    newToPlatformDivider: 'उद्यमिका पर नए हैं?',
    createAccountBtn: 'अपना उद्यमिका खाता बनाएँ',
    alreadyHaveAccount: 'पहले से खाता है?',
    signInLink: 'साइन इन करें',
    passwordPinLabel: '4-अंकों का पिन या पासवर्ड',
    quickDemoLabel: 'डेमो खाता',
    statTotalDeliveries: 'कुल डिलीवरी',
    statLifetimeEarnings: 'कुल कमाई',
    statDistanceCovered: 'तय दूरी',
    statPartnerRating: 'साथी रेटिंग',
    tabCompletedHistory: 'पूर्ण कार्य',
    filterAllTasks: 'सभी पास के कार्य',
    filterMyRole: 'मेरी भूमिका अनुसार',
    filterLightOnly: 'केवल हल्के (≤ 2 किग्रा)',
    availabilityLabel: 'ड्यूटी स्थिति',
    statusAvailableWork: 'कार्य के लिए उपलब्ध',
    statusOnBreak: 'ब्रेक पर',
    payoutSettledUpi: 'तुरंत UPI प्राप्त',
    completedTasksEmpty: 'इस सत्र में अभी कोई पूर्ण डिलीवरी नहीं है। यहाँ देखने के लिए कोई कार्य पूरा करें।',

    statusInStock: 'स्टॉक में उपलब्ध',
    statusOutOfStock: 'स्टॉक समाप्त',
    statusUnlisted: 'सूची से हटाया गया',
    markOutOfStockBtn: 'स्टॉक समाप्त करें',
    markInStockBtn: 'स्टॉक उपलब्ध करें',
    unlistProductBtn: 'सूची से हटाएँ',
    relistProductBtn: 'पुनः सूचीबद्ध करें',

    backToHomeBtn: 'होम पेज',
    frontNavHowItWorks: 'यह कैसे काम करता है',
    frontNavBuyers: 'खरीदारों के लिए',
    frontNavSellers: 'विक्रेताओं के लिए',
    frontNavDelivery: 'डिलीवरी नेटवर्क',
    frontHeroKicker: 'समावेशी स्थानीय ई-कॉमर्स',
    frontHeadlinePart1: 'गाँव के कारीगर',
    frontHeadlineJoin: 'जो',
    frontHeadlinePart2: 'हर घर तक पहुँचें।',
    frontHeroLead:
      'उद्यमिका ग्रामीण महिला उद्यमियों और दिव्यांग कारीगरों को सीधे स्थानीय खरीदारों से जोड़ता है—स्पष्ट मूल्य तुलना, सरल बहुभाषी इंटरफ़ेस और सम्मानजनक स्थानीय डिलीवरी रोज़गार के साथ।',
    frontPrimaryCta: 'शुरू करें — लॉगिन या खाता बनाएँ',
    frontSecondaryCta: 'जानें उद्यमिका कैसे काम करता है',
    frontGistHeading: 'खरीदारों, ग्रामीण निर्माताओं और स्थानीय डिलीवरी साथियों के लिए एक समावेशी मंच',
    frontGistSubheading:
      'कम नेटवर्क वाले गाँवों और समावेशी समुदायों के लिए निर्मित—बोलकर खोज, सीधे UPI भुगतान और ऑफ़लाइन-सुरक्षित सिंक के साथ।',
    frontPillar1Title: 'बोलकर खोज और बहुभाषी सुविधा',
    frontPillar1Desc:
      'अंग्रेज़ी, हिन्दी या तेलुगु में बोलकर उत्पाद खोजें और चेकआउट भरें—उच्च कंट्रास्ट मोड और बड़े अक्षर (A+ / A++) विकल्पों के साथ।',
    frontPillar2Title: 'सीधा UPI और बिना शुल्क भुगतान',
    frontPillar2Desc:
      'पारदर्शी भीम UPI और COD ट्रैकिंग, तुरंत स्टॉक नियंत्रण और अपने उद्यम के लाइव बिक्री आंकड़ों के साथ ऑर्डर संभालें।',
    frontPillar3Title: 'ऑफ़लाइन-सुरक्षित सिंक और स्मार्ट डिस्पैच',
    frontPillar3Desc:
      'नेटवर्क बंद होने पर भी ऑर्डर डिवाइस पर सुरक्षित रहते हैं, इंटरनेट आते ही बिना दोहराव के सिंक होते हैं और स्थानीय पिकअप भेजते हैं।',
    frontOpenRoleBtn: 'साइन इन पर जाएँ',

    statsPeriodLabel: 'पिछले 12 महीने · लाइव स्टोर डेटा',
    statsScopeAll: 'सभी माध्यम',
    statsScopeUpi: 'UPI डायरेक्ट',
    statsScopeCod: 'कैश ऑन डिलीवरी',
    statsListedProducts: 'सूचीबद्ध उत्पाद',
    statsScoreTitle: 'स्टोर प्रदर्शन स्कोर',
    statsScoreHeadline: 'मज़बूत स्थानीय मांग',
    statsScoreSummary: 'समय पर पैकिंग और भरोसेमंद गुणवत्ता से स्थानीय ग्राहक बार-बार ऑर्डर करते हैं।',
    statsMonthlySalesChart: 'मासिक बिक्री',
    statsWeeklyHeatmap: 'ऑर्डर और पैकिंग समय',
    statsHeatmapOrdersUnit: 'ऑर्डर',
    statsDonutPayoutTitle: 'भुगतान और बकाया विभाजन',
    statsViewOrders: 'ऑर्डर देखें',
    statsManageProducts: 'उत्पाद संभालें',
    statsViewPayments: 'भुगतान देखें',
    delivPeriodLabel: 'सक्रिय चक्र · स्थानीय डिलीवरी नेटवर्क',
    delivScopeAll: 'सभी कार्य',
    delivScopeActive: 'चल रहे कार्य',
    delivScopeHistory: 'पूर्ण कार्य',
    delivScoreTitle: 'साथी विश्वसनीयता स्कोर',
    delivScoreHeadline: 'शीर्ष स्थानीय रेटिंग',
    delivScoreSummary: 'समय पर डिलीवरी और सुरक्षित पैकेट संभालने से प्राथमिकता वाले पिकअप मिलते हैं।',
    delivChartTitle: 'साप्ताहिक डिलीवरी कमाई',
    delivHeatmapTitle: 'व्यस्त डिलीवरी समय',
    delivHeatmapUnit: 'ट्रिप',
    delivDonutTitle: 'कार्य प्रकार के अनुसार कमाई',

    offlineBadge: 'ऑफ़लाइन',
    onlineBadge: 'ऑनलाइन',
    offlineNoticeTitle: 'इंटरनेट कनेक्शन नहीं है — ऑफ़लाइन मोड सक्रिय',
    offlineNoticeDesc:
      'आप ऑर्डर दर्ज करना जारी रख सकती हैं। पुष्टि किए गए लेनदेन सुरक्षित रूप से इसी डिवाइस पर "सिंक लंबित" के रूप में सहेजे जाते हैं।',
    restoredNoticeTitle: 'इंटरनेट कनेक्शन वापस आ गया',
    restoredNoticeDesc: 'सहेजे गए लेनदेन अपने आप सिंक किए जा रहे हैं।',
    syncSuccessNotice: 'सभी लंबित लेनदेन सफलतापूर्वक सिंक हो गए।',
    syncFailedNoticeTitle: 'सर्वर उपलब्ध नहीं — लेनदेन डिवाइस पर सुरक्षित है',
    syncStatusPending: 'सिंक लंबित',
    syncStatusSyncing: 'सिंक हो रहा है',
    syncStatusSynced: 'सिंक पूर्ण',
    syncStatusFailed: 'सिंक विफल',
    retrySyncBtn: 'पुनः प्रयास करें',
    syncAllBtn: 'लंबित सिंक करें',
    pendingQueueLabel: 'स्थानीय रूप से सहेजा गया',
    orderSavedOfflineTitle: 'ऑर्डर ऑफ़लाइन सहेजा गया (सिंक लंबित)',
    orderSavedOfflineDesc:
      'इंटरनेट बंद है। आपका ऑर्डर इसी डिवाइस पर सुरक्षित है और नेटवर्क आते ही अपने आप सिंक हो जाएगा।',
    orderSyncFailedTitle: 'डिवाइस पर सहेजा गया — सर्वर सिंक विफल',
    orderSyncFailedDesc:
      'अभी सर्वर से पुष्टि नहीं हो सकी। आपका डेटा सुरक्षित है—कुछ भी खोया नहीं है। तैयार होने पर "पुनः प्रयास करें" दबाएँ।',
    recentSyncActivityTitle: 'लेनदेन सिंक स्थिति',
    idempotencyKeyLabel: 'सिंक कुंजी',
    aiVoiceErrorDesc:
      'आवाज़ स्पष्ट रूप से पहचानी नहीं जा सकी या उपलब्ध नहीं है। आपका लिखा हुआ पाठ सुरक्षित है—कृपया हाथ से टाइप या सुधार करें।',
    aiVoiceCheckoutBtn: 'बोलकर विवरण भरें',
    aiVoiceUncertainWarning:
      'पुष्टि करने से पहले कृपया बोलकर भरे गए विवरण की जांच करें। अनिश्चित वॉइस डेटा कभी अपने आप सहेजा नहीं जाता।',
    aiManualFallbackHint: 'पुष्टि करने से पहले आप नीचे कोई भी विवरण स्वयं बदल सकती हैं।',
    voiceTranscribing: 'आवाज़ लिखी जा रही है...',
    voiceErrPermission:
      'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र में माइक की अनुमति दें या हाथ से टाइप करें।',
    voiceErrNoMic: 'इस डिवाइस पर माइक्रोफ़ोन नहीं मिला। कृपया हाथ से टाइप करें।',
    voiceErrNoSpeech: 'कोई आवाज़ सुनाई नहीं दी। कृपया फिर से बोलें या हाथ से टाइप करें।',
    voiceErrMissingKey:
      'इस ब्राउज़र में सीधी वॉइस सेवा उपलब्ध नहीं है। Chrome/Safari में खोलें या .env.local में GEMINI_API_KEY जोड़ें।',
  },
  te: {
    brandName: 'ఉద్యమిక',
    navMarketplace: 'మార్కెట్',
    navSeller: 'విక్రేత కేంద్రం',
    navSellerStats: 'గణాంకాలు',
    navSellerOrders: 'ఆర్డర్లు & చెల్లింపులు',
    navSellerProducts: 'ఉత్పత్తులు',
    navSellerSchemes: 'పథకాలు',
    navDelivery: 'డెలివరీ',
    cartButton: 'బుట్ట',
    a11yBarLabel: 'సౌలభ్య సాధనాలు',
    highContrastToggle: 'అధిక కాంట్రాస్ట్',
    highContrastOn: 'అధిక కాంట్రాస్ట్ ఆన్',
    darkModeToggle: 'డార్క్ మోడ్',
    lightModeToggle: 'లైట్ మోడ్',
    textSizeLabel: 'అక్షర పరిమాణం',
    textNormal: 'అ',
    textLarge: 'అ+',
    textXLarge: 'అ++',
    listenButton: 'వినండి',
    stopSpeakingButton: 'ఆపండి',
    voiceUnavailable: 'ఈ బ్రౌజర్‌లో వాయిస్ శోధన లేదు. క్రింది పదాలను నొక్కండి.',

    heroKicker: 'గ్రామీణ మహిళలు మరియు దివ్యాంగ కళాకారుల నుండి నేరుగా',
    heroTitle: 'స్వచ్ఛమైన గ్రామీణ ఉత్పత్తులు, ప్రతి ఇంటికి సరైన ధర',
    heroSubtitle:
      'స్థానిక తయారీదారులను పోల్చండి, మీ భాషలో కథనాలు వినండి మరియు సమ్మిళిత స్థానిక డెలివరీకి మద్దతు ఇవ్వండి.',
    heroPrimaryCta: 'పచ్చళ్లు & వస్తువులు పోల్చండి',
    heroSecondaryCta: 'డెలివరీ భాగస్వామిగా చేరండి',
    searchPlaceholder: 'పచ్చడి, మామిడి, వెదురు లేదా విక్రేత పేరు శోధించండి...',
    voiceSearchBtn: 'వాయిస్ శోధన',
    voiceListening: 'వింటున్నాము...',
    voiceQuickTry: 'వెతికి చూడండి:',
    filterSellerLabel: 'స్థానిక విక్రేతను ఎంచుకోండి',
    allSellers: 'అందరు స్థానిక విక్రేతలు',
    catAll: 'అన్ని వస్తువులు',
    catPickles: 'పచ్చళ్లు',
    catHandicrafts: 'హస్తకళలు',
    catSpices: 'అప్పడాలు & మసాలాలు',
    viewCompareBtn: 'విక్రేతల పోలిక',
    viewGridBtn: 'కార్డ్ వ్యూ',
    compareBannerTitle: 'విక్రేత-ఆధారిత ఉత్పత్తి పోలిక',
    compareBannerSubtitle:
      'ధృవీకరించబడిన స్థానిక తయారీదారుల ధరలు మరియు ప్యాక్ బరువులు. కార్ట్‌లో చేర్చడానికి బరువు ఎంచుకోండి.',
    colSeller: 'స్థానిక తయారీదారు & బ్యాడ్జ్',
    colProduct: 'ఉత్పత్తి',
    colWeight: 'ప్యాక్ బరువు',
    colPrice: 'ధర',
    colAction: 'ఆర్డర్',
    badgeWomenOwned: 'మహిళా యాజమాన్య గ్రామీణ సంస్థ',
    badgeDifferentlyAbled: 'దివ్యాంగ కళాకారులు',
    selectQuantity: 'బరువు ఎంచుకోండి',
    addToCart: 'బుట్టలో చేర్చండి',
    addedFeedback: 'చేర్చబడింది',
    noResultsTitle: 'సరిపోయే వస్తువులు లేవు',
    noResultsDesc: 'అన్ని స్థానిక వస్తువులను చూడటానికి శోధన లేదా ఫిల్టర్ తొలగించండి.',
    resetFilters: 'అన్ని ఉత్పత్తులు చూపండి',
    makerStoryHeading: 'తయారీదారు కథ',

    cartTitle: 'మీ మార్కెట్ బుట్ట',
    cartEmpty: 'మీ బుట్ట ఖాళీగా ఉంది. ఇంట్లో తయారుచేసిన పచ్చళ్లు లేదా హస్తకళలను చేర్చండి.',
    subtotal: 'వస్తువుల మొత్తం',
    deliveryFee: 'స్థానిక డెలివరీ',
    freeDelivery: 'ఉచితం (గ్రామీణ సంఘం)',
    totalAmount: 'చెల్లించాల్సిన మొత్తం',
    checkoutName: 'మీ పూర్తి పేరు',
    checkoutPhone: 'మొబైల్ నంబర్ (10 అంకెలు)',
    checkoutAddress: 'ఇల్లు / వీధి / గ్రామం చిరునామా',
    paymentMethodLabel: 'చెల్లింపు విధానం',
    paymentUpi: 'UPI (BHIM / PhonePe / GPay)',
    paymentCod: 'డెలివరీ సమయంలో నగదు (COD)',
    placeOrderBtn: 'ఆర్డర్ నిర్ధారించండి',
    orderSuccessTitle: 'ఆర్డర్ నిర్ధారించబడింది & విక్రేతకు పంపబడింది',
    orderSuccessDesc: 'ఆర్డర్ అంగీకరించడానికి మరియు డెలివరీకి పంపడానికి విక్రేత కేంద్రాన్ని చూడండి.',
    continueShopping: 'మార్కెట్‌కు తిరిగి వెళ్ళండి',
    removeItem: 'తొలగించు',

    sellerPortalTitle: 'విక్రేత & సంఘం డ్యాష్‌బోర్డ్',
    sellerPortalSubtitle:
      'ఆర్డర్‌లను నిర్వహించండి, AI డిమాండ్ చిట్కాలు చూడండి, బ్యాంక్ చెల్లింపులు ట్రాక్ చేయండి మరియు గ్రాంట్ల కోసం దరఖాస్తు చేయండి.',
    activeEnterpriseLabel: 'ప్రస్తుత వంటగది / వర్క్‌షాప్',
    statTotalSales: 'మొత్తం అమ్మకాలు',
    statActiveOrders: 'ప్రస్తుత ఆర్డర్లు',
    statMonthlyEarnings: 'నెలవారీ ఆదాయం',
    ordersSectionTitle: 'వచ్చిన ఆర్డర్ల నిర్వహణ',
    ordersSectionSubtitle: 'కస్టమర్లను అప్‌డేట్ చేయడానికి మరియు డెలివరీ భాగస్వామిని పిలవడానికి పెద్ద బటన్ నొక్కండి.',
    statusPending: 'కొత్త ఆర్డర్',
    statusAccepted: 'అంగీకరించబడింది',
    statusPacking: 'ప్యాకింగ్',
    statusReady: 'పికప్‌కు సిద్ధం',
    btnAccept: 'అంగీకరించు',
    btnPacking: 'ప్యాకింగ్',
    btnReadyPickup: 'పికప్ సిద్ధం',
    dispatchedToDeliveryNote: 'సిద్ధం — డెలివరీ నెట్‌వర్క్‌కు పంపబడింది',
    aiInsightsTitle: 'AI అంచనాలు & మెరుగుదల సూచనలు',
    aiInsightsSubtitle: 'మీ వస్తువుల కోసం సులభమైన డిమాండ్ అంచనాలు మరియు ప్యాకింగ్ చిట్కాలు.',
    markPlanned: 'ప్రణాళికలో చేర్చండి',
    plannedBadge: 'ప్రణాళిక సిద్ధం',
    paymentsTitle: 'చెల్లింపులు & బ్యాంక్ ట్రాకర్',
    paymentsSubtitle: 'దాచిన రుసుములు లేవు. మీ బ్యాంక్ లేదా UPI ఖాతాకు నేరుగా చెల్లింపు.',
    settledPayouts: 'చెల్లించిన మొత్తం',
    pendingBalance: 'పెండింగ్ బ్యాలెన్స్',
    bankTransferStatus: 'బదిలీ స్థితి',
    directBankVerified: 'బ్యాంక్ / UPI సక్రియం',
    colDate: 'తేదీ',
    colOrderRef: 'ఆర్డర్ నం',
    colChannel: 'విధానం',
    colAmount: 'మొత్తం',
    colStatus: 'స్థితి',
    statusSettled: 'జమ అయింది',
    statusPendingPay: 'ప్రాసెసింగ్',
    schemesTitle: 'ప్రభుత్వ పథకాలు & గ్రాంట్ల కేంద్రం',
    schemesSubtitle:
      'మీ అర్హతను తనిఖీ చేయండి మరియు గ్రామ సమన్వయకర్త నుండి ఉచిత దరఖాస్తు సహాయం పొందండి.',
    eligibilityChecklist: 'అర్హత తనిఖీ జాబితా',
    applyAssistanceBtn: 'దరఖాస్తు / సహాయం పొందండి',
    assistanceModalTitle: 'పథకం సహాయ అభ్యర్థన',
    assistanceSubmittedTitle: 'సహాయ అభ్యర్థన పంపబడింది',
    assistanceSubmittedDesc:
      'మా స్థానిక ఉద్యమిక సమన్వయకర్త 24 గంటల్లో మీ భాషలో ఫారమ్ పూర్తి చేయడానికి కాల్ చేస్తారు.',
    assistanceNotesLabel: 'ఏవైనా ప్రశ్నలు లేదా సహాయం కావాలా? (ఐచ్ఛికం)',
    assistanceNotesPlaceholder: 'ఉదాహరణ: ఆధార్ బ్యాంక్ లింకింగ్ సహాయం కావాలి...',
    submitAssistanceBtn: 'అభ్యర్థన పంపండి',
    closeModalBtn: 'మూసివేయండి',

    deliveryPortalTitle: 'హైపర్‌లోకల్ డెలివరీ & ఉపాధి నెట్‌వర్క్',
    deliveryPortalSubtitle:
      'నిరుద్యోగ యువత మరియు దివ్యాంగ భాగస్వాములకు నడక, సైకిల్ లేదా ఇ-రిక్షా ద్వారా సౌకర్యవంతమైన స్థానిక ఉపాధి.',
    onboardingTitle: 'భాగస్వామి నమోదు',
    onboardingSubtitle: 'సౌకర్యవంతమైన పని ఎంపికలు మరియు తక్షణ రోజువారీ చెల్లింపులతో సులభమైన నమోదు.',
    partnerNameLabel: 'పూర్తి పేరు',
    partnerPhoneLabel: 'మొబైల్ నంబర్',
    partnerVillageLabel: 'గ్రామం / వార్డు',
    workModeLabel: 'ఇష్టమైన పని విధానం',
    modeWalking: 'నడక (1 కి.మీ లోపు)',
    modeBicycle: 'సైకిల్ (1–4 కి.మీ)',
    modeERickshaw: 'ఇ-రిక్షా (పెద్ద ప్యాకెట్లు)',
    modePackaging: 'ఇంటి వద్ద ప్యాకింగ్ సహాయం',
    specialNeedsToggle: 'నేను దివ్యాంగ భాగస్వామిని లేదా సులభమైన పనిని ఇష్టపడతాను',
    specialNeedsPrefsLabel: 'అవసరమైన సౌకర్యాలను ఎంచుకోండి',
    prefAudioGuidance: 'వాయిస్ ద్వారా మార్గదర్శకత్వం',
    prefNoHeavyLift: 'తేలికపాటి ప్యాకెట్లు మాత్రమే (2 కిలోల లోపు)',
    prefMorningHours: 'పగటి / ఉదయం షిఫ్ట్‌లు మాత్రమే',
    prefGroundPickup: 'నేరుగా గేటు వద్ద పికప్',
    registerPartnerBtn: 'డెలివరీ భాగస్వామి ID సక్రియం చేయండి',
    partnerActiveTitle: 'సక్రియ భాగస్వామి ప్రొఫైల్',
    editProfileBtn: 'ఎంపికలు మార్చండి',
    taskBoardTitle: 'స్థానిక పని బోర్డు',
    taskBoardSubtitle: 'సమీప వంటశాలల నుండి పికప్ పనులను స్వీకరించండి మరియు తక్షణ UPI చెల్లింపు పొందండి.',
    myActiveTasksTitle: 'నా ప్రస్తుత పనులు',
    tabAvailableTasks: 'అందుబాటులో ఉన్న పనులు',
    tabMyTasks: 'నా పనులు',
    pickupFrom: 'పికప్',
    dropoffTo: 'డ్రాప్-ఆఫ్',
    distanceLabel: 'దూరం',
    weightLabel: 'బరువు',
    payoutLabel: 'తక్షణ చెల్లింపు',
    acceptJobBtn: 'పని స్వీకరించండి',
    markPickedUpBtn: 'పికప్ పూర్తయింది',
    markDeliveredBtn: 'డెలివరీ పూర్తయింది',
    deliveredComplete: 'డెలివరీ & చెల్లింపు పూర్తయింది',
    noTasksAvailable: 'సమీప పనులన్నీ తీసుకోబడ్డాయి. కొత్త పని కోసం విక్రేత కేంద్రంలో ఆర్డర్ సిద్ధం చేయండి!',
    noActiveTasks: 'ప్రస్తుతం పనులు లేవు. అందుబాటులో ఉన్న పనుల నుండి ఒక పనిని స్వీకరించండి.',
    totalEarnedToday: 'నేటి సంపాదన',

    loginHeading: 'ఉద్యమికలో లాగిన్ అవ్వండి',
    loginSubheading: 'మీ ఖాతా పాత్రను ఎంచుకోండి — కొనుగోలుదారు, విక్రేత లేదా డెలివరీ భాగస్వామి.',
    roleBuyerTitle: 'నేను కొనుగోలుదారుని',
    roleBuyerDesc: 'స్థానిక తయారీదారుల పచ్చళ్లు, హస్తకళలు మరియు మసాలాలను పోల్చి ఇంటి వద్దకే ఆర్డర్ చేయండి.',
    roleSellerTitle: 'నేను విక్రేతను',
    roleSellerDesc: 'మీ స్వంత ఫోటోతో ఉత్పత్తులను చేర్చండి, ఆర్డర్లను నిర్వహించండి మరియు మీ వ్యక్తిగత గణాంకాలను చూడండి.',
    sellerExistingTab: 'ఇప్పటికే ఉన్న విక్రేత',
    sellerNewTab: 'కొత్త విక్రేత ఖాతా',
    selectSellerAccount: 'మీ సంస్థ ఖాతాను ఎంచుకోండి',
    signInAsBuyerBtn: 'కొనుగోలుదారుగా కొనసాగండి',
    signInAsSellerBtn: 'నా విక్రేత కేంద్రంలోకి లాగిన్ అవ్వండి',
    createSellerBtn: 'విక్రేత ఖాతా సృష్టించి తెరవండి',
    enterpriseNameLabel: 'విక్రేత / సంస్థ పేరు',
    villageLabel: 'గ్రామం & రాష్ట్రం',
    trustBadgeLabel: 'సంస్థ బ్యాడ్జ్',
    storyLabel: 'సంక్షిప్త తయారీదారు కథ',
    upiLabel: 'నేరుగా చెల్లింపుల కోసం UPI ID',
    signOutBtn: 'ఖాతా మార్చండి',
    signedInAs: 'లాగిన్:',
    buyerRoleBadge: 'కొనుగోలుదారు',
    sellerRoleBadge: 'విక్రేత',
    deliveryRoleBadge: 'డెలివరీ భాగస్వామి',
    roleDeliveryTitle: 'నేను డెలివరీ భాగస్వామిని',
    roleDeliveryDesc: 'నడక, సైకిల్ లేదా ఇ-రిక్షా ద్వారా సమీప పికప్ పనులను స్వీకరించి తక్షణ చెల్లింపు పొందండి.',
    signInAsDeliveryBtn: 'డెలివరీ భాగస్వామిగా లాగిన్ అవ్వండి',

    privateStatsNotice: 'వ్యక్తిగత స్టోర్ వ్యూ — మీ ఖాతాకు మాత్రమే చెందిన అమ్మకాలు, ఆర్డర్లు మరియు చెల్లింపులు చూపబడుతున్నాయి.',
    listProductTitle: 'కొత్త ఉత్పత్తిని చేర్చండి',
    listProductSubtitle: 'మీ ఉత్పత్తి ఫోటోను అప్‌లోడ్ చేసి, బరువు మరియు ధరలను సెట్ చేసి మార్కెట్‌లో ప్రచురించండి.',
    productNameLabel: 'ఉత్పత్తి పేరు',
    productNamePlaceholder: 'ఉదాహరణ: ఇంట్లో చేసిన వెల్లుల్లి పచ్చడి',
    productDescLabel: 'సంక్షిప్త వివరణ',
    productDescPlaceholder: 'పదార్థాలు, రుచి మరియు తయారీ విధానం...',
    productCategoryLabel: 'వర్గం',
    productPhotoLabel: 'మీ ఉత్పత్తి ఫోటో',
    uploadPhotoBtn: 'ఉత్పత్తి ఫోటో అప్‌లోడ్ చేయండి',
    changePhotoBtn: 'ఫోటో మార్చండి',
    photoHint: 'మీ ఫోన్ లేదా కంప్యూటర్ నుండి స్పష్టమైన ఫోటో ఎంచుకోండి (JPG/PNG).',
    price250gLabel: '250 గ్రా ధర (₹)',
    price500gLabel: '500 గ్రా ధర (₹)',
    price1kgLabel: '1 కిలో ధర (₹)',
    price2kgLabel: '2 కిలోల ధర (₹)',
    publishProductBtn: 'మార్కెట్‌లో ఉత్పత్తిని ప్రచురించండి',
    productListedToast: 'మీ ఉత్పత్తి ఇప్పుడు మార్కెట్‌లో ప్రత్యక్షంగా ఉంది!',
    myListedProductsTitle: 'నా జాబితా చేసిన ఉత్పత్తులు',
    noListedProducts: 'మీరు ఇంకా ఏ ఉత్పత్తులను జాబితా చేయలేదు. పై ఫారమ్ ద్వారా మీ మొదటి ఉత్పత్తిని చేర్చండి.',
    noSellerOrders: 'మీ స్టోర్‌కు ఇంకా కొత్త ఆర్డర్లు లేవు.',
    noSellerPayments: 'మీ ఖాతాకు ఇంకా చెల్లింపు లావాదేవీలు నమోదు కాలేదు.',

    amazonSignInTitle: 'సైన్ ఇన్ చేయండి',
    amazonCreateTitle: 'ఖాతా సృష్టించండి',
    newToPlatformDivider: 'ఉద్యమికలో కొత్తవారా?',
    createAccountBtn: 'మీ ఉద్యమిక ఖాతాను సృష్టించండి',
    alreadyHaveAccount: 'ఇప్పటికే ఖాతా ఉందా?',
    signInLink: 'సైన్ ఇన్',
    passwordPinLabel: '4-అంకెల పిన్ లేదా పాస్‌వర్డ్',
    quickDemoLabel: 'డెమో ఖాతా',
    statTotalDeliveries: 'మొత్తం డెలివరీలు',
    statLifetimeEarnings: 'మొత్తం సంపాదన',
    statDistanceCovered: 'తిరిగిన దూరం',
    statPartnerRating: 'భాగస్వామి రేటింగ్',
    tabCompletedHistory: 'పూర్తయినవి',
    filterAllTasks: 'సమీపంలోని అన్నీ',
    filterMyRole: 'నా పాత్రకు సరిపోయేవి',
    filterLightOnly: 'తేలికపాటివి (≤ 2 కిలో)',
    availabilityLabel: 'డ్యూటీ స్థితి',
    statusAvailableWork: 'పనులకు అందుబాటులో',
    statusOnBreak: 'విరామంలో',
    payoutSettledUpi: 'తక్షణ UPI జమ అయింది',
    completedTasksEmpty: 'ఈ సెషన్‌లో ఇంకా పూర్తయిన డెలివరీలు లేవు. ఇక్కడ చూడటానికి ఒక పనిని పూర్తి చేయండి.',

    statusInStock: 'స్టాక్‌లో ఉంది',
    statusOutOfStock: 'స్టాక్ అయిపోయింది',
    statusUnlisted: 'జాబితా నుండి తీసివేయబడింది',
    markOutOfStockBtn: 'స్టాక్ అయిపోయింది అని గుర్తించండి',
    markInStockBtn: 'స్టాక్‌లో ఉంచండి',
    unlistProductBtn: 'జాబితా నుండి తీసివేయండి',
    relistProductBtn: 'మళ్ళీ జాబితా చేయండి',

    backToHomeBtn: 'హోమ్ పేజీ',
    frontNavHowItWorks: 'ఎలా పనిచేస్తుంది',
    frontNavBuyers: 'కొనుగోలుదారులు',
    frontNavSellers: 'విక్రేతలు',
    frontNavDelivery: 'డెలివరీ నెట్‌వర్క్',
    frontHeroKicker: 'సమ్మిళిత స్థానిక వాణిజ్యం',
    frontHeadlinePart1: 'గ్రామీణ తయారీదారులు',
    frontHeadlineJoin: 'ఇప్పుడు',
    frontHeadlinePart2: 'ప్రతి ఇంటికి చేరుతారు.',
    frontHeroLead:
      'ఉద్యమిక గ్రామీణ మహిళా వ్యాపారాలు మరియు దివ్యాంగ కళాకారులను నేరుగా స్థానిక కొనుగోలుదారులతో కలుపుతుంది—స్పష్టమైన ధర పోలిక, బహుభాషా సౌలభ్యం మరియు సమానమైన స్థానిక డెలివరీ ఉపాధితో.',
    frontPrimaryCta: 'ప్రారంభించండి — సైన్ ఇన్ లేదా ఖాతా సృష్టించండి',
    frontSecondaryCta: 'ఉద్యమిక ఎలా పనిచేస్తుందో చూడండి',
    frontGistHeading: 'కొనుగోలుదారులు, గ్రామీణ తయారీదారులు మరియు డెలివరీ భాగస్వాముల కోసం ఒక సమ్మిళిత వేదిక',
    frontGistSubheading:
      'తక్కువ నెట్‌వర్క్ ఉన్న గ్రామాలు మరియు సమ్మిళిత సంఘాల కోసం రూపొందించబడింది—వాయిస్ సౌలభ్యం, నేరుగా UPI చెల్లింపులు మరియు ఆఫ్‌లైన్-సురక్షిత సింక్‌తో.',
    frontPillar1Title: 'వాయిస్ & బహుభాషా సౌలభ్యం',
    frontPillar1Desc:
      'ఇంగ్లీష్, హిందీ లేదా తెలుగులో వాయిస్ ద్వారా ఉత్పత్తులను శోధించి చెకౌట్ పూర్తి చేయండి—అధిక కాంట్రాస్ట్ మరియు A+ / A++ అక్షర పరిమాణాలతో.',
    frontPillar2Title: 'నేరుగా UPI & సురక్షిత చెల్లింపులు',
    frontPillar2Desc:
      'స్పష్టమైన BHIM UPI మరియు COD ట్రాకింగ్, తక్షణ స్టాక్ నియంత్రణ మరియు మీ సంస్థ కోసం లైవ్ అమ్మకాల గణాంకాలతో ఆర్డర్లను నిర్వహించండి.',
    frontPillar3Title: 'ఆఫ్‌లైన్-సురక్షిత సింక్ & స్మార్ట్ డిస్పాచ్',
    frontPillar3Desc:
      'నెట్‌వర్క్ లేనప్పుడు కూడా ఆర్డర్లు మీ డివైస్‌లో సురక్షితంగా ఉంటాయి, కనెక్షన్ వచ్చిన వెంటనే డూప్లికేట్ లేకుండా సింక్ అవుతాయి.',
    frontOpenRoleBtn: 'సైన్ ఇన్ కు వెళ్ళండి',

    statsPeriodLabel: 'గత 12 నెలలు · లైవ్ స్టోర్ డేటా',
    statsScopeAll: 'అన్ని ఆర్డర్లు',
    statsScopeUpi: 'UPI డైరెక్ట్',
    statsScopeCod: 'క్యాష్ ఆన్ డెలివరీ',
    statsListedProducts: 'జాబితా చేసిన ఉత్పత్తులు',
    statsScoreTitle: 'స్టోర్ పనితీరు స్కోర్',
    statsScoreHeadline: 'స్థిరమైన స్థానిక డిమాండ్',
    statsScoreSummary: 'సమయానికి ప్యాకింగ్ మరియు నాణ్యత కారణంగా స్థానిక కొనుగోలుదారులు మళ్లీ ఆర్డర్ చేస్తారు.',
    statsMonthlySalesChart: 'నెలవారీ అమ్మకాలు',
    statsWeeklyHeatmap: 'ఆర్డర్ మరియు ప్యాకింగ్ సమయం',
    statsHeatmapOrdersUnit: 'ఆర్డర్లు',
    statsDonutPayoutTitle: 'చెల్లింపు & బ్యాలెన్స్ విభజన',
    statsViewOrders: 'ఆర్డర్లు చూడండి',
    statsManageProducts: 'ఉత్పత్తులు నిర్వహించండి',
    statsViewPayments: 'చెల్లింపులు చూడండి',
    delivPeriodLabel: 'యాక్టివ్ సైకిల్ · స్థానిక డెలివరీ నెట్‌వర్క్',
    delivScopeAll: 'అన్ని పనులు',
    delivScopeActive: 'ప్రస్తుత పనులు',
    delivScopeHistory: 'పూర్తయినవి',
    delivScoreTitle: 'భాగస్వామి విశ్వసనీయత',
    delivScoreHeadline: 'అత్యుత్తమ స్థానిక రేటింగ్',
    delivScoreSummary: 'సమయానికి డెలివరీ చేయడం మరియు జాగ్రత్తగా పార్శిల్ అందించడం ప్రాధాన్యత పికప్‌లను ఇస్తుంది.',
    delivChartTitle: 'వారపు డెలివరీ ఆదాయం',
    delivHeatmapTitle: 'రద్దీ డెలివరీ సమయాలు',
    delivHeatmapUnit: 'ట్రిప్పులు',
    delivDonutTitle: 'పని విధానం వారీగా ఆదాయం',

    offlineBadge: 'ఆఫ్‌లైన్',
    onlineBadge: 'ఆన్‌లైన్',
    offlineNoticeTitle: 'ఇంటర్నెట్ లేదు — ఆఫ్‌లైన్ మోడ్ సక్రియంగా ఉంది',
    offlineNoticeDesc:
      'మీరు ఆర్డర్‌లను నమోదు చేయడం కొనసాగించవచ్చు. నిర్ధారించిన లావాదేవీలు ఈ డివైస్‌లో సురక్షితంగా "సింక్ పెండింగ్"గా సేవ్ అవుతాయి.',
    restoredNoticeTitle: 'ఇంటర్నెట్ కనెక్షన్ తిరిగి వచ్చింది',
    restoredNoticeDesc: 'సేవ్ చేసిన లావాదేవీలను స్వయంచాలకంగా సింక్ చేస్తున్నాము.',
    syncSuccessNotice: 'పెండింగ్‌లో ఉన్న అన్ని లావాదేవీలు సర్వర్‌తో సింక్ అయ్యాయి.',
    syncFailedNoticeTitle: 'సర్వర్ అందుబాటులో లేదు — లావాదేవీ డివైస్‌లో సురక్షితంగా ఉంది',
    syncStatusPending: 'సింక్ పెండింగ్',
    syncStatusSyncing: 'సింక్ అవుతోంది',
    syncStatusSynced: 'సింక్ అయింది',
    syncStatusFailed: 'సింక్ విఫలమైంది',
    retrySyncBtn: 'మళ్ళీ ప్రయత్నించండి',
    syncAllBtn: 'పెండింగ్ సింక్ చేయండి',
    pendingQueueLabel: 'స్థానికంగా సేవ్ అయింది',
    orderSavedOfflineTitle: 'ఆర్డర్ ఆఫ్‌లైన్‌లో సేవ్ అయింది (సింక్ పెండింగ్)',
    orderSavedOfflineDesc:
      'ఇంటర్నెట్ కనెక్షన్ లేదు. మీ ఆర్డర్ ఈ డివైస్‌లో సురక్షితంగా ఉంది మరియు నెట్‌వర్క్ వచ్చిన వెంటనే స్వయంచాలకంగా సింక్ అవుతుంది.',
    orderSyncFailedTitle: 'స్థానికంగా సేవ్ అయింది — సర్వర్ సింక్ విఫలమైంది',
    orderSyncFailedDesc:
      'ప్రస్తుతం సర్వర్ నిర్ధారించలేకపోయింది. మీ లావాదేవీ ప్రత్యేక కీతో సురక్షితంగా ఉంది. సిద్ధమైనప్పుడు "మళ్ళీ ప్రయత్నించండి" నొక్కండి.',
    recentSyncActivityTitle: 'లావాదేవీ సింక్ స్థితి',
    idempotencyKeyLabel: 'సింక్ కీ',
    aiVoiceErrorDesc:
      'వాయిస్ గుర్తింపు స్పష్టంగా అర్థం కాలేదు లేదా అందుబాటులో లేదు. మీరు టైప్ చేసిన వివరాలు అలాగే ఉన్నాయి—దయచేసి మాన్యువల్‌గా నమోదు చేయండి.',
    aiVoiceCheckoutBtn: 'వాయిస్ ద్వారా వివరాలు',
    aiVoiceUncertainWarning:
      'నిర్ధారించే ముందు వాయిస్ వివరాలను తనిఖీ చేయండి. అనిశ్చిత వాయిస్ డేటా ఎప్పుడూ స్వయంచాలకంగా సేవ్ చేయబడదు.',
    aiManualFallbackHint: 'నిర్ధారించే ముందు మీరు క్రింది వివరాలను మాన్యువల్‌గా సవరించవచ్చు.',
    voiceTranscribing: 'వాయిస్‌ను టెక్స్ట్‌గా మారుస్తున్నాము...',
    voiceErrPermission:
      'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్‌లో మైక్ అనుమతి ఇవ్వండి లేదా మాన్యువల్‌గా టైప్ చేయండి.',
    voiceErrNoMic: 'ఈ పరికరంలో మైక్రోఫోన్ కనుగొనబడలేదు. దయచేసి టైప్ చేయండి.',
    voiceErrNoSpeech: 'మాట వినిపించలేదు. మళ్ళీ స్పష్టంగా మాట్లాడండి లేదా టైప్ చేయండి.',
    voiceErrMissingKey:
      'ఈ బ్రౌజర్‌లో వాయిస్ సేవ అందుబాటులో లేదు. Chrome/Safari లో తెరవండి లేదా .env.local లో GEMINI_API_KEY సెట్ చేయండి.',
  },
};
