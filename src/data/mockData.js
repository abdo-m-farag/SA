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
  // ========================
  // Protein Supplements (14)
  // ========================
  {
    id: 1,
    name: 'Optimum Gold Standard Whey Protein 2.27kg',
    category: 'Protein Supplements',
    price: 3250,
    description:
      'Double Rich Chocolate whey protein blend delivering 24g of protein and 5.5g of BCAAs per serving for daily muscle recovery.',
    image: '/images/products/whey-protein-chocolate.jpg',
    stock: 16,
  },
  {
    id: 2,
    name: 'Nitro-Tech Performance Whey Protein 1.8kg',
    category: 'Protein Supplements',
    price: 2950,
    description:
      'French Vanilla whey protein formula enhanced with peptides and creatine to support lean muscle strength and recovery.',
    image: '/images/products/whey-protein-vanilla.jpg',
    stock: 12,
  },
  {
    id: 3,
    name: 'Dymatize ISO100 Hydrolyzed Isolate 2.3kg',
    category: 'Protein Supplements',
    price: 4100,
    description:
      'Ultra-fast-absorbing hydrolyzed 100% whey protein isolate with 25g protein and less than 1g sugar per scoop.',
    image: '/images/products/isolate-protein-gold.jpg',
    stock: 9,
  },
  {
    id: 4,
    name: 'Clear Whey Isolate Refresh 900g',
    category: 'Protein Supplements',
    price: 1950,
    description:
      'Light, juice-style hydrolyzed whey isolate offering 20g of protein per serving with zero milky texture.',
    image: '/images/products/isolate-protein-clear.jpg',
    stock: 3,
  },
  {
    id: 5,
    name: 'Serious Mass High-Calorie Gainer 5.4kg',
    category: 'Protein Supplements',
    price: 3450,
    description:
      'Calorie-dense mass gainer providing 1,250 calories and 50g protein per serving for hardgainers and bulking phases.',
    image: '/images/products/mass-gainer-serious.jpg',
    stock: 7,
  },
  {
    id: 6,
    name: 'True-Mass Lean Weight Gainer 2.6kg',
    category: 'Protein Supplements',
    price: 2400,
    description:
      'Balanced multi-protein and complex carbohydrate mass gainer formulated for steady lean mass gain.',
    image: '/images/products/mass-gainer-lean.jpg',
    stock: 0,
  },
  {
    id: 7,
    name: 'Micronized Creatine Monohydrate 500g',
    category: 'Protein Supplements',
    price: 1150,
    description:
      '100% pure micronized creatine monohydrate to boost explosive strength, power output, and training volume.',
    image: '/images/products/creatine-monohydrate-500g.jpg',
    stock: 3,
  },
  {
    id: 8,
    name: 'Platinum Pure Creatine Monohydrate 400g',
    category: 'Protein Supplements',
    price: 890,
    description:
      'Unflavored HPLC-tested creatine monohydrate powder that mixes easily into water or post-workout shakes.',
    image: '/images/products/creatine-monohydrate-300g.jpg',
    stock: 18,
  },
  {
    id: 9,
    name: 'C4 Original Pre-Workout 390g',
    category: 'Protein Supplements',
    price: 1450,
    description:
      'Explosive energy pre-workout with beta-alanine, arginine AKG, and caffeine for intense focus and endurance.',
    image: '/images/products/pre-workout-surge.jpg',
    stock: 11,
  },
  {
    id: 10,
    name: 'Stim-Free Nitric Pump Pre-Workout 320g',
    category: 'Protein Supplements',
    price: 1300,
    description:
      'Caffeine-free pre-workout packed with L-citrulline and nitrosigine for vascularity and late-evening sessions.',
    image: '/images/products/pre-workout-pump.jpg',
    stock: 6,
  },
  {
    id: 11,
    name: 'Xtend Original BCAA Powder 420g',
    category: 'Protein Supplements',
    price: 1250,
    description:
      '7g of 2:1:1 BCAAs with electrolytes to support intra-workout hydration and reduce muscle soreness.',
    image: '/images/products/bcaa-recovery.jpg',
    stock: 14,
  },
  {
    id: 12,
    name: 'L-Glutamine Recovery Powder 400g',
    category: 'Protein Supplements',
    price: 920,
    description:
      'Pure micronized L-glutamine amino acid powder supporting muscle tissue repair and immune health.',
    image: '/images/products/glutamine-powder.jpg',
    stock: 10,
  },
  {
    id: 13,
    name: 'Quest Chocolate Chip Protein Bars (Box of 12)',
    category: 'Protein Supplements',
    price: 1180,
    description:
      'Soft-baked protein bars delivering 21g of dairy protein and 4g net carbs per bar for on-the-go nutrition.',
    image: '/images/products/protein-bars-chocolate.jpg',
    stock: 22,
  },
  {
    id: 14,
    name: 'Carb Killa Peanut Nutter Protein Bars (Box of 12)',
    category: 'Protein Supplements',
    price: 1290,
    description:
      'Triple-layered high-protein crunchy bars with 20g protein and low sugar per bar.',
    image: '/images/products/protein-bars-peanut.jpg',
    stock: 2,
  },

  // ===================
  // Gym Equipment (14)
  // ===================
  {
    id: 15,
    name: 'Dial-Adjust Dumbbell Pair (2.5kg–24kg)',
    category: 'Gym Equipment',
    price: 6400,
    description:
      'Space-saving adjustable dumbbell set with quick-turn weight dial from 2.5kg up to 24kg per hand.',
    image: '/images/products/dumbbells-adjustable.jpg',
    stock: 5,
  },
  {
    id: 16,
    name: 'Rubber Hex Dumbbell Pair (10kg)',
    category: 'Gym Equipment',
    price: 1850,
    description:
      'Anti-roll hexagon dumbbells encased in durable protective rubber with knurled chrome handles.',
    image: '/images/products/dumbbells-hex.jpg',
    stock: 14,
  },
  {
    id: 17,
    name: '20kg Olympic Steel Barbell (2.2m)',
    category: 'Gym Equipment',
    price: 4600,
    description:
      'Competition-grade 28mm shaft Olympic barbell with smooth rotating brass-bushing sleeves and medium knurling.',
    image: '/images/products/barbell-olympic.jpg',
    stock: 4,
  },
  {
    id: 18,
    name: 'Chrome EZ-Curl Barbell Bar (120cm)',
    category: 'Gym Equipment',
    price: 1650,
    description:
      'Ergonomically angled curl bar designed to reduce wrist strain during bicep curls and tricep extensions.',
    image: '/images/products/barbell-ez-curl.jpg',
    stock: 9,
  },
  {
    id: 19,
    name: 'Olympic Rubber Bumper Plates (20kg Pair)',
    category: 'Gym Equipment',
    price: 3900,
    description:
      'Low-bounce virgin rubber bumper plates with stainless steel 2-inch center inserts for Olympic lifts.',
    image: '/images/products/weight-plates-bumper.jpg',
    stock: 8,
  },
  {
    id: 20,
    name: 'Cast Iron Grip Weight Plates (10kg Pair)',
    category: 'Gym Equipment',
    price: 1450,
    description:
      'Tri-grip solid cast iron plates with baked enamel finish for easy loading onto barbells and plate-loaded racks.',
    image: '/images/products/weight-plates-iron.jpg',
    stock: 0,
  },
  {
    id: 21,
    name: 'Powder-Coated Cast Iron Kettlebell 16kg',
    category: 'Gym Equipment',
    price: 1750,
    description:
      'Single-piece cast iron kettlebell with matte powder finish and flat machined base for swings and goblet squats.',
    image: '/images/products/kettlebell-16kg.jpg',
    stock: 10,
  },
  {
    id: 22,
    name: 'Competition Steel Kettlebell 12kg',
    category: 'Gym Equipment',
    price: 1320,
    description:
      'Color-coded competition kettlebell with uniform dimensions and smooth bare-steel handle for high-rep conditioning.',
    image: '/images/products/kettlebell-12kg.jpg',
    stock: 3,
  },
  {
    id: 23,
    name: 'Heavy-Duty Adjustable Incline Weight Bench',
    category: 'Gym Equipment',
    price: 5200,
    description:
      '7-position backrest and 3-position seat bench built from 14-gauge steel supporting up to 350kg.',
    image: '/images/products/weight-bench-adjustable.jpg',
    stock: 6,
  },
  {
    id: 24,
    name: 'Steel Frame Flat Utility Gym Bench',
    category: 'Gym Equipment',
    price: 2850,
    description:
      'Rigid flat bench with high-density stitched vinyl pad and non-slip rubber feet for heavy bench pressing.',
    image: '/images/products/weight-bench-flat.jpg',
    stock: 8,
  },
  {
    id: 25,
    name: 'Motorized Folding Home Treadmill (3.0 HP)',
    category: 'Gym Equipment',
    price: 24500,
    description:
      'Quiet 3.0 HP motor treadmill featuring 15% auto-incline, cushioned running deck, and hydraulic soft-drop fold.',
    image: '/images/products/treadmill-folding.jpg',
    stock: 2,
  },
  {
    id: 26,
    name: 'Multi-Station Cable Home Gym Machine',
    category: 'Gym Equipment',
    price: 32000,
    description:
      'All-in-one resistance station with high/low pulleys, chest press arm, leg developer, and 70kg weight stack.',
    image: '/images/products/resistance-machine-home-gym.jpg',
    stock: 3,
  },
  {
    id: 27,
    name: 'No-Screw Doorway Pull-Up & Chin-Up Bar',
    category: 'Gym Equipment',
    price: 780,
    description:
      'Leverage-mounted doorway pull-up bar with multi-grip foam handles for wide, narrow, and neutral pull-ups.',
    image: '/images/products/pullup-bar-doorway.jpg',
    stock: 19,
  },
  {
    id: 28,
    name: 'Wall-Mounted Heavy Steel Pull-Up Bar',
    category: 'Gym Equipment',
    price: 1490,
    description:
      'Heavy-gauge bolted wall chin-up bar with angled grip ends and eyelet anchor for suspension trainers.',
    image: '/images/products/pullup-bar-wall.jpg',
    stock: 7,
  },

  // =================
  // Accessories (16)
  // =================
  {
    id: 29,
    name: 'Padded Cotton Deadlift Lifting Straps',
    category: 'Accessories',
    price: 290,
    description:
      'Heavy-weave cotton lifting straps with neoprene wrist cushioning to secure grip on heavy rows and deadlifts.',
    image: '/images/products/lifting-straps.jpg',
    stock: 25,
  },
  {
    id: 30,
    name: 'Heavy-Duty Thumb-Loop Wrist Wraps (18")',
    category: 'Accessories',
    price: 320,
    description:
      'Elasticated competition-style wrist wraps providing firm joint stability during bench presses and overhead lifts.',
    image: '/images/products/wrist-wraps.jpg',
    stock: 20,
  },
  {
    id: 31,
    name: '7mm Neoprene Compression Knee Sleeves',
    category: 'Accessories',
    price: 890,
    description:
      'Contoured 7mm thick neoprene sleeves delivering warmth, joint compression, and rebound support for heavy squats.',
    image: '/images/products/knee-sleeves.jpg',
    stock: 11,
  },
  {
    id: 32,
    name: 'Breathable Padded Weightlifting Gloves',
    category: 'Accessories',
    price: 380,
    description:
      'Ventilated fingerless gym gloves with silicone palm grip and quick-pull finger tabs.',
    image: '/images/products/gym-gloves-padded.jpg',
    stock: 18,
  },
  {
    id: 33,
    name: 'Leather Pro Gym Gloves with Wrist Support',
    category: 'Accessories',
    price: 490,
    description:
      'Genuine leather palm training gloves featuring integrated hook-and-loop wrist wrap stabilization.',
    image: '/images/products/gym-gloves-full-wrist.jpg',
    stock: 0,
  },
  {
    id: 34,
    name: 'Non-Slip Fabric Resistance Bands (3-Pack)',
    category: 'Accessories',
    price: 540,
    description:
      'Three woven cotton-latex glute bands (Light, Medium, Heavy) that never roll or pinch during lower-body work.',
    image: '/images/products/resistance-bands-fabric.jpg',
    stock: 21,
  },
  {
    id: 35,
    name: 'Resistance Tube Set with Handles & Anchor',
    category: 'Accessories',
    price: 680,
    description:
      'Stackable 5-tube resistance band kit with cushioned handles, ankle straps, and door anchor for full-body training.',
    image: '/images/products/resistance-bands-tubes.jpg',
    stock: 15,
  },
  {
    id: 36,
    name: 'Double-Wall Stainless Steel Shaker 700ml',
    category: 'Accessories',
    price: 450,
    description:
      'Insulated leak-proof stainless steel shaker bottle with wire whisk ball to keep shakes cold for hours.',
    image: '/images/products/shaker-bottle-stainless.jpg',
    stock: 16,
  },
  {
    id: 37,
    name: 'Classic BPA-Free Protein Shaker 600ml',
    category: 'Accessories',
    price: 210,
    description:
      'Lightweight BPA-free shaker cup with embossed milliliter markings, flip cap, and stainless mixing ball.',
    image: '/images/products/shaker-bottle-bpa-free.jpg',
    stock: 30,
  },
  {
    id: 38,
    name: 'Water-Resistant Sports Gym Duffel Bag (40L)',
    category: 'Accessories',
    price: 980,
    description:
      'Durable 40-liter gym duffel with ventilated shoe tunnel, padded shoulder strap, and side bottle pocket.',
    image: '/images/products/gym-bag-duffel.jpg',
    stock: 9,
  },
  {
    id: 39,
    name: 'Tactical Fitness Backpack with Meal Compartment',
    category: 'Accessories',
    price: 1420,
    description:
      'Multi-compartment athletic backpack featuring insulated meal storage, laptop sleeve, and laser-cut MOLLE webbing.',
    image: '/images/products/gym-bag-backpack.jpg',
    stock: 3,
  },
  {
    id: 40,
    name: 'Half-Gallon Sports Hydration Jug (2.2L)',
    category: 'Accessories',
    price: 360,
    description:
      'High-capacity 2.2L gym water bottle with ergonomic carry handle and leak-proof stainless steel screw cap.',
    image: '/images/products/water-bottle-gallon.jpg',
    stock: 14,
  },
  {
    id: 41,
    name: 'Ball-Bearing Aluminum Speed Jump Rope',
    category: 'Accessories',
    price: 280,
    description:
      'Lightweight knurled aluminum handles with 360-degree dual ball bearings and adjustable coated steel cable.',
    image: '/images/products/jump-rope-speed.jpg',
    stock: 24,
  },
  {
    id: 42,
    name: '8mm Non-Slip TPE Exercise & Yoga Mat',
    category: 'Accessories',
    price: 620,
    description:
      'Eco-friendly dual-layer textured TPE mat offering superior cushioning for stretching, core work, and mobility.',
    image: '/images/products/yoga-mat-tpe.jpg',
    stock: 13,
  },
  {
    id: 43,
    name: '10mm Double-Prong Leather Weightlifting Belt',
    category: 'Accessories',
    price: 1350,
    description:
      'Full-grain 10mm suede-lined leather powerlifting belt with heavy-duty double-prong steel buckle.',
    image: '/images/products/weightlifting-belt-leather.jpg',
    stock: 7,
  },
  {
    id: 44,
    name: 'Contoured Nylon Squat & Lifting Belt',
    category: 'Accessories',
    price: 690,
    description:
      'Lightweight 6-inch contoured nylon gym belt with steel tension roller and quick-adjust Velcro strap.',
    image: '/images/products/weightlifting-belt-nylon.jpg',
    stock: 12,
  },
];

export const INITIAL_PENDING_ORDERS = [
  {
    id: 'ORD-1001',
    customerName: 'Omar Hassan',
    phone: '01012345678',
    address: '14 El-Tahrir St, Dokki, Giza',
    items: [
      {
        productId: 1,
        name: 'Optimum Gold Standard Whey Protein 2.27kg',
        quantity: 1,
        price: 3250,
      },
      {
        productId: 36,
        name: 'Double-Wall Stainless Steel Shaker 700ml',
        quantity: 2,
        price: 450,
      },
    ],
    total: 4150,
  },
  {
    id: 'ORD-1002',
    customerName: 'Nourhan Adel',
    phone: '01198765432',
    address: '28 Makram Ebeid St, Nasr City, Cairo',
    items: [
      {
        productId: 7,
        name: 'Micronized Creatine Monohydrate 500g',
        quantity: 1,
        price: 1150,
      },
      {
        productId: 34,
        name: 'Non-Slip Fabric Resistance Bands (3-Pack)',
        quantity: 1,
        price: 540,
      },
    ],
    total: 1690,
  },
  {
    id: 'ORD-1003',
    customerName: 'Karim Tarek',
    phone: '01234567890',
    address: '5 Golf St, Maadi, Cairo',
    items: [
      {
        productId: 21,
        name: 'Powder-Coated Cast Iron Kettlebell 16kg',
        quantity: 1,
        price: 1750,
      },
      {
        productId: 32,
        name: 'Breathable Padded Weightlifting Gloves',
        quantity: 1,
        price: 380,
      },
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
      {
        productId: 15,
        name: 'Dial-Adjust Dumbbell Pair (2.5kg–24kg)',
        quantity: 1,
        price: 6400,
      },
    ],
    total: 6400,
  },
  {
    id: 'ORD-1005',
    customerName: 'Salma Khaled',
    phone: '01511223344',
    address: '9 Syria St, Mohandessin, Giza',
    items: [
      {
        productId: 9,
        name: 'C4 Original Pre-Workout 390g',
        quantity: 1,
        price: 1450,
      },
      {
        productId: 43,
        name: '10mm Double-Prong Leather Weightlifting Belt',
        quantity: 1,
        price: 1350,
      },
    ],
    total: 2800,
  },
  {
    id: 'ORD-1006',
    customerName: 'Mostafa Nabil',
    phone: '01099887766',
    address: '17 Abbas El-Akkad St, Nasr City, Cairo',
    items: [
      {
        productId: 3,
        name: 'Dymatize ISO100 Hydrolyzed Isolate 2.3kg',
        quantity: 1,
        price: 4100,
      },
      {
        productId: 36,
        name: 'Double-Wall Stainless Steel Shaker 700ml',
        quantity: 1,
        price: 450,
      },
    ],
    total: 4550,
  },
];
