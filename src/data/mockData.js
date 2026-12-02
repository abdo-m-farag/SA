export const CATEGORIES = [
  'Protein Supplements',
  'Gym Equipment',
  'Accessories',
];

export const INITIAL_ACCOUNTS = [
  { email: 'user', password: '12345', role: 'customer' },
  { email: 'admin', password: '12345', role: 'admin' },
  { email: 'inventory', password: '12345', role: 'inventory' },
  { email: 'delivery', password: '12345', role: 'delivery' },
];

export const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Whey Isolate Gold 2kg',
    category: 'Protein Supplements',
    price: 2850,
    description:
      'Fast-absorbing whey protein isolate delivering 27g of pure protein per scoop with minimal carbs and fat.',
    image: '🥤',
    stock: 14,
  },
  {
    id: 2,
    name: 'Creatine Monohydrate 500g',
    category: 'Protein Supplements',
    price: 950,
    description:
      'Micronized 100% pure creatine monohydrate to support strength, power output, and muscle recovery.',
    image: '⚡',
    stock: 3, // Low stock product for stock message demo
  },
  {
    id: 3,
    name: 'Casein Night Protein 1.8kg',
    category: 'Protein Supplements',
    price: 2400,
    description:
      'Slow-digesting micellar casein designed to fuel muscle recovery overnight.',
    image: '🥛',
    stock: 9,
  },
  {
    id: 4,
    name: 'Pre-Workout Surge 300g',
    category: 'Protein Supplements',
    price: 1150,
    description:
      'Clean energy and pump formula with citrulline malate, beta-alanine, and natural caffeine.',
    image: '🔥',
    stock: 11,
  },
  {
    id: 5,
    name: 'Adjustable Dumbbell Pair (24kg)',
    category: 'Gym Equipment',
    price: 6200,
    description:
      'Space-saving dial-adjust dumbbell set ranging from 2.5kg to 24kg per hand.',
    image: '🏋️',
    stock: 6,
  },
  {
    id: 6,
    name: 'Cast Iron Kettlebell 16kg',
    category: 'Gym Equipment',
    price: 1750,
    description:
      'Powder-coated solid cast iron kettlebell with wide ergonomic grip for swings and presses.',
    image: '🔔',
    stock: 8,
  },
  {
    id: 7,
    name: 'Fabric Resistance Bands Set',
    category: 'Gym Equipment',
    price: 540,
    description:
      'Three non-slip woven resistance loops (Light, Medium, Heavy) for warm-ups and lower-body training.',
    image: '🎗️',
    stock: 20,
  },
  {
    id: 8,
    name: 'Leather Lifting Belt',
    category: 'Accessories',
    price: 1350,
    description:
      'Double-prong 10mm supportive leather weight belt built for heavy squats and deadlifts.',
    image: '🥋',
    stock: 7,
  },
  {
    id: 9,
    name: 'Padded Lifting Gloves',
    category: 'Accessories',
    price: 380,
    description:
      'Breathable mesh workout gloves with wrist wrap support and anti-slip palm padding.',
    image: '🧤',
    stock: 18,
  },
  {
    id: 10,
    name: 'Stainless Shaker Bottle 700ml',
    category: 'Accessories',
    price: 420,
    description:
      'Leak-proof double-wall stainless steel shaker with wire whisk ball for smooth mixing.',
    image: '🧴',
    stock: 15,
  },
];

export const INITIAL_PENDING_ORDERS = [
  {
    id: 'ORD-1001',
    customerName: 'Omar Hassan',
    phone: '01012345678',
    address: '14 El-Tahrir St, Dokki, Giza',
    items: [
      { productId: 1, name: 'Whey Isolate Gold 2kg', quantity: 1, price: 2850 },
      { productId: 10, name: 'Stainless Shaker Bottle 700ml', quantity: 2, price: 420 },
    ],
    total: 3690,
  },
  {
    id: 'ORD-1002',
    customerName: 'Nourhan Adel',
    phone: '01198765432',
    address: '28 Makram Ebeid St, Nasr City, Cairo',
    items: [
      { productId: 2, name: 'Creatine Monohydrate 500g', quantity: 1, price: 950 },
      { productId: 7, name: 'Fabric Resistance Bands Set', quantity: 1, price: 540 },
    ],
    total: 1490,
  },
  {
    id: 'ORD-1003',
    customerName: 'Karim Tarek',
    phone: '01234567890',
    address: '5 Golf St, Maadi, Cairo',
    items: [
      { productId: 6, name: 'Cast Iron Kettlebell 16kg', quantity: 1, price: 1750 },
      { productId: 9, name: 'Padded Lifting Gloves', quantity: 1, price: 380 },
    ],
    total: 2130,
  },
];

export const INITIAL_PREPARED_ORDERS = [
  {
    id: 'ORD-1004',
    customerName: 'Youssef Mahmoud',
    phone: '01055443322',
    address: '42 El-Hegaz St, Heliopolis, Cairo',
    items: [
      { productId: 5, name: 'Adjustable Dumbbell Pair (24kg)', quantity: 1, price: 6200 },
    ],
    total: 6200,
  },
  {
    id: 'ORD-1005',
    customerName: 'Salma Khaled',
    phone: '01511223344',
    address: '9 Syria St, Mohandessin, Giza',
    items: [
      { productId: 4, name: 'Pre-Workout Surge 300g', quantity: 1, price: 1150 },
      { productId: 8, name: 'Leather Lifting Belt', quantity: 1, price: 1350 },
    ],
    total: 2500,
  },
  {
    id: 'ORD-1006',
    customerName: 'Mostafa Nabil',
    phone: '01099887766',
    address: '17 Abbas El-Akkad St, Nasr City, Cairo',
    items: [
      { productId: 3, name: 'Casein Night Protein 1.8kg', quantity: 1, price: 2400 },
      { productId: 10, name: 'Stainless Shaker Bottle 700ml', quantity: 1, price: 420 },
    ],
    total: 2820,
  },
];
