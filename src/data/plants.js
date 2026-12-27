export const PRODUCTS = [
  {
    id: 'monstera-albo',
    name: 'Monstera Albo Borsigiana Variegata',
    botanicalName: 'Monstera deliciosa var. borsigiana albo-variegata',
    category: 'rare',
    categoryLabel: 'Rare Botanical',
    price: 2999,
    originalPrice: 3899,
    rating: 4.95,
    reviewCount: 48,
    badge: 'RARE COLLECTOR',
    badgeType: 'rare',
    image: '/images/monstera-albo.webp',
    description: 'The pinnacle of luxury botanical collections. Each leaf presents a unique marbled canvas of stark alabaster white against deep jungle emerald. Cultivated in our specialized micro-climate glasshouses and acclimated for modern living rooms.',
    care: {
      light: 'Bright Indirect Light (Filtered sun)',
      water: 'Allow top 50% of soil to dry (~7-10 days)',
      humidity: '65%+ Ideal (Tolerates 50%+)',
      difficulty: 'Moderate',
      petSafe: false,
      soil: 'Chunky Aroid Bark & Perlite Blend'
    },
    dimensions: {
      height: '18" - 24"',
      potDiameter: '6" Nursery Pot / 7" Ceramic'
    },
    potOptions: [
      { id: 'terracotta', name: 'Artisan Fluted Terracotta', priceDiff: 0, hex: '#C86D51' },
      { id: 'sandstone', name: 'Fluted Warm Sandstone', priceDiff: 299, hex: '#DFD5C6' },
      { id: 'basalt', name: 'Matte Basalt Black', priceDiff: 349, hex: '#2A2E2B' }
    ],
    highlights: [
      'High-contrast genetic sectorial variegation',
      'Acclimated to average residential humidity',
      'Root system fully developed with active growth point',
      'Includes certificate of botanical authenticity'
    ],
    reviews: [
      {
        author: 'Eleanor Vance',
        rating: 5,
        date: '3 days ago',
        verified: true,
        comment: 'Arrived in museum-grade climate packaging! The white half-moon fenestration on the newest leaf is simply breathtaking. A centerpiece in my study.'
      },
      {
        author: 'Julian Thorne',
        rating: 5,
        date: '2 weeks ago',
        verified: true,
        comment: 'Worth every penny. The root health was immaculate, and the terracotta pot compliments the marbled foliage elegantly.'
      }
    ]
  },
  {
    id: 'pink-princess',
    name: 'Philodendron Pink Princess',
    botanicalName: 'Philodendron erubescens "Pink Princess"',
    category: 'rare',
    categoryLabel: 'Rare Botanical',
    price: 1199,
    originalPrice: 1599,
    rating: 4.9,
    reviewCount: 64,
    badge: 'TOP SELLER',
    badgeType: 'bestseller',
    image: '/images/pink-princess.webp',
    description: 'A botanical masterpiece featuring dramatic dark burgundy heart leaves splashed with bubblegum neon pink variegation. A self-heading climber that adds instant editorial elegance to any sunlit sanctuary.',
    care: {
      light: 'Bright Filtered Indirect Light',
      water: 'Water when top 2 inches feel dry (~8-10 days)',
      humidity: '55% - 70%',
      difficulty: 'Beginner Friendly',
      petSafe: false,
      soil: 'Nutrient-rich Peat & Pumice mix'
    },
    dimensions: {
      height: '14" - 18"',
      potDiameter: '5.5" Nursery Pot / 6.5" Ceramic'
    },
    potOptions: [
      { id: 'basalt', name: 'Matte Basalt Black', priceDiff: 0, hex: '#2A2E2B' },
      { id: 'sandstone', name: 'Fluted Warm Sandstone', priceDiff: 249, hex: '#DFD5C6' },
      { id: 'terracotta', name: 'Artisan Fluted Terracotta', priceDiff: 199, hex: '#C86D51' }
    ],
    highlights: [
      'Vivid neon bubblegum pink marbled sectors',
      'Tolerates moderate indoor conditions gracefully',
      'Fast grower during spring and summer',
      'Pot included with drainage tray'
    ],
    reviews: [
      {
        author: 'Camilla Moreau',
        rating: 5,
        date: '1 week ago',
        verified: true,
        comment: 'The pink is so intense in natural light! Lyndra Garden packaging is so superior to any nursery I have ordered from before.'
      }
    ]
  },
  {
    id: 'anthurium-clarinervium',
    name: 'Anthurium Clarinervium Velvet',
    botanicalName: 'Anthurium clarinervium',
    category: 'indoor',
    categoryLabel: 'Indoor Foliage',
    price: 1499,
    originalPrice: 1999,
    rating: 4.88,
    reviewCount: 39,
    badge: 'VELVET LEAVES',
    badgeType: 'special',
    image: '/images/anthurium-clarinervium.webp',
    description: 'Distinguished by thick, emerald velvet cardiod leaves veined with shimmering crystalline silver lines. Indigenous to Mexican karst limestone cliffs, it brings a tactile, sculptural serenity to contemporary interiors.',
    care: {
      light: 'Medium to Bright Indirect Light',
      water: 'Water once weekly; likes even light moisture',
      humidity: '60% - 80%',
      difficulty: 'Moderate',
      petSafe: false,
      soil: 'Orchid Bark, Charcoal & Coir Mix'
    },
    dimensions: {
      height: '16" - 20"',
      potDiameter: '6" Ceramic Pot'
    },
    potOptions: [
      { id: 'sandstone', name: 'Fluted Warm Sandstone', priceDiff: 0, hex: '#DFD5C6' },
      { id: 'basalt', name: 'Matte Basalt Black', priceDiff: 249, hex: '#2A2E2B' },
      { id: 'terracotta', name: 'Artisan Fluted Terracotta', priceDiff: 199, hex: '#C86D51' }
    ],
    highlights: [
      'Luminescent crystal-white leaf veins',
      'Thick tactile suede-like foliage texture',
      'Naturally compact growth habit',
      'Thrives in ambient indoor light'
    ],
    reviews: [
      {
        author: 'Marcus Sterling',
        rating: 5,
        date: '5 days ago',
        verified: true,
        comment: 'The texture of these leaves is hypnotic. Visitors to my studio constantly ask if it is a real plant!'
      }
    ]
  },
  {
    id: 'fiddle-leaf-fig',
    name: 'Ficus Lyrata Bambino Tree',
    botanicalName: 'Ficus lyrata "Bambino"',
    category: 'indoor',
    categoryLabel: 'Statement Tree',
    price: 1799,
    originalPrice: 2299,
    rating: 4.85,
    reviewCount: 92,
    badge: 'ARCHITECTURAL',
    badgeType: 'featured',
    image: '/images/fiddle-leaf-fig.webp',
    description: 'A compact, robust cultivar of the celebrated Fiddle Leaf Fig. Features dense, glossy violin-shaped foliage stacked tightly along an upright architectural trunk. Pre-conditioned to settle smoothly into bright living room corners.',
    care: {
      light: 'Bright Consistent Indirect to Direct Morning Sun',
      water: 'Water deeply when top 3 inches dry out',
      humidity: '45% - 65%',
      difficulty: 'Beginner Friendly',
      petSafe: false,
      soil: 'Fast Draining Aerated Potting Mix'
    },
    dimensions: {
      height: '38" - 48"',
      potDiameter: '10" Fluted Cylinder'
    },
    potOptions: [
      { id: 'sandstone', name: 'Fluted Warm Sandstone', priceDiff: 0, hex: '#DFD5C6' },
      { id: 'basalt', name: 'Matte Basalt Black', priceDiff: 349, hex: '#2A2E2B' },
      { id: 'terracotta', name: 'Artisan Fluted Terracotta', priceDiff: 299, hex: '#C86D51' }
    ],
    highlights: [
      'Substantial architectural statement foliage',
      'Bambino cultivar is more pest and drought resilient',
      'Potted in premium organic slow-release enriched substrate',
      'Climate-boxed with double thermal insulation'
    ],
    reviews: [
      {
        author: 'Sarah Jenkins',
        rating: 5,
        date: '2 weeks ago',
        verified: true,
        comment: 'It stands tall and stately in our dining area. Zero leaf drop since arrival. Extraordinary care in shipping.'
      }
    ]
  },
  {
    id: 'juniper-bonsai',
    name: 'Artisan Japanese Juniper Bonsai',
    botanicalName: 'Juniperus procumbens "Nana"',
    category: 'bonsai',
    categoryLabel: 'Living Sculpture',
    price: 2499,
    originalPrice: 3199,
    rating: 4.97,
    reviewCount: 52,
    badge: '7 YEARS TRAINED',
    badgeType: 'rare',
    image: '/images/juniper-bonsai.webp',
    description: 'An aged, traditionally wire-shaped living sculpture trained for seven years by master bonsai artisans. Nestled in a handmade wabi-sabi ceramic dish with living river moss and crushed obsidian pebbles.',
    care: {
      light: 'Bright Light / Morning Direct Sun or Grow Light',
      water: 'Mist foliage daily; soak soil when moss feels dry',
      humidity: '50% - 70%',
      difficulty: 'Moderate',
      petSafe: true,
      soil: 'Akadama, Pumice & Kiryu volcanic grit'
    },
    dimensions: {
      height: '12" - 15"',
      potDiameter: '9" Oval Glazed Dish'
    },
    potOptions: [
      { id: 'basalt', name: 'Wabi-Sabi Charcoal Slate', priceDiff: 0, hex: '#2A2E2B' },
      { id: 'terracotta', name: 'Aged Clay Ceramic', priceDiff: 199, hex: '#8B5A3C' }
    ],
    highlights: [
      '7-Year branch and trunk refinement',
      'Includes Japanese pruning shears & copper moisture gauge',
      'Living emerald moss bed included',
      'Full step-by-step master styling manual'
    ],
    reviews: [
      {
        author: 'Kenji Takahashi',
        rating: 5,
        date: '1 month ago',
        verified: true,
        comment: 'Authentic proportion and root presentation. The branch wiring was done with immense patience. Pure zen.'
      }
    ]
  },
  {
    id: 'calathea-orbifolia',
    name: 'Calathea Orbifolia Prayer Plant',
    botanicalName: 'Goeppertia orbifolia',
    category: 'pet-friendly',
    categoryLabel: 'Pet Friendly / Lush',
    price: 699,
    originalPrice: 899,
    rating: 4.86,
    reviewCount: 78,
    badge: '100% PET SAFE',
    badgeType: 'petsafe',
    image: '/images/calathea-orbifolia.webp',
    description: 'A non-toxic pet-safe marvel celebrated for its massive circular leaves painted with metallic silver pin-stripes. Gently folds its leaves upwards at dusk in a graceful prayer motion.',
    care: {
      light: 'Medium to Low Filtered Light (No direct rays)',
      water: 'Keep consistently moist with filtered or rainwater',
      humidity: '65%+ Ideal',
      difficulty: 'Moderate',
      petSafe: true,
      soil: 'Spongy Organic Coir & Worm Castings'
    },
    dimensions: {
      height: '16" - 20"',
      potDiameter: '7" Minimalist Bowl'
    },
    potOptions: [
      { id: 'sandstone', name: 'Sandstone Natural Bowl', priceDiff: 0, hex: '#DFD5C6' },
      { id: 'terracotta', name: 'Artisan Fluted Terracotta', priceDiff: 149, hex: '#C86D51' },
      { id: 'basalt', name: 'Matte Basalt Black', priceDiff: 199, hex: '#2A2E2B' }
    ],
    highlights: [
      'Certified non-toxic to dogs and cats',
      'Silver painted pinstripe foliage',
      'Active diurnal nyctinastic movement (prayer leaves)',
      'Exceptional natural air humidifying properties'
    ],
    reviews: [
      {
        author: 'Jessica & Oliver (Golden Retriever)',
        rating: 5,
        date: '3 weeks ago',
        verified: true,
        comment: 'Finally a sensational, lush tropical plant that I do not have to worry about my pup nibbling on!'
      }
    ]
  },
  {
    id: 'bird-of-paradise',
    name: 'Strelitzia Nicolai White Giant',
    botanicalName: 'Strelitzia nicolai',
    category: 'indoor',
    categoryLabel: 'Statement Tree',
    price: 1699,
    originalPrice: 2199,
    rating: 4.92,
    reviewCount: 110,
    badge: 'JUNGLE OASIS',
    badgeType: 'bestseller',
    image: '/images/bird-of-paradise.webp',
    description: 'Transform any room into a high-ceiling botanical resort. Towering emerald paddle-shaped leaves that naturally split to allow breezes through in their native South African habitats.',
    care: {
      light: 'Bright Direct Morning to Strong Indirect Light',
      water: 'Water thoroughly when top 2 inches dry',
      humidity: '40% - 60%',
      difficulty: 'Beginner Friendly',
      petSafe: false,
      soil: 'Rich Loamy Soil with Pumice'
    },
    dimensions: {
      height: '42" - 52"',
      potDiameter: '11" Floor Planter'
    },
    potOptions: [
      { id: 'terracotta', name: 'Artisan Fluted Terracotta', priceDiff: 0, hex: '#C86D51' },
      { id: 'sandstone', name: 'Fluted Warm Sandstone', priceDiff: 299, hex: '#DFD5C6' },
      { id: 'basalt', name: 'Matte Basalt Black', priceDiff: 349, hex: '#2A2E2B' }
    ],
    highlights: [
      'Huge majestic paddle leaves up to 2 feet long',
      'Rapid growth rate with regular feeding',
      'Provides impressive vertical architecture',
      'Includes premium heavy-duty ceramic saucer'
    ],
    reviews: [
      {
        author: 'David Chen',
        rating: 5,
        date: '4 days ago',
        verified: true,
        comment: 'Instant luxury hotel vibe in my living room. Came with zero blemish on leaves. Super impressive.'
      }
    ]
  },
  {
    id: 'sansevieria-moonshine',
    name: 'Sansevieria Moonshine Silver',
    botanicalName: 'Dracaena trifasciata "Moonshine"',
    category: 'low-light',
    categoryLabel: 'Low Light / Purifier',
    price: 499,
    originalPrice: 699,
    rating: 4.94,
    reviewCount: 130,
    badge: 'INDESTRUCTIBLE',
    badgeType: 'easy',
    image: '/images/sansevieria-moonshine.webp',
    description: 'An ethereal architectural succulent displaying broad, silvery mint-green erect sword fronds. Renowned as the most resilient houseplant in existence, thriving in low light and producing oxygen all night.',
    care: {
      light: 'Thrives in Low, Fluorescent, or Bright Light',
      water: 'Extremely drought tolerant; water once every 3-4 weeks',
      humidity: 'Adapts to any indoor humidity',
      difficulty: 'Beginner (Unkillable)',
      petSafe: false,
      soil: 'Cactus & Succulent Perlite Mix'
    },
    dimensions: {
      height: '16" - 22"',
      potDiameter: '6.5" Ceramic Cylinder'
    },
    potOptions: [
      { id: 'basalt', name: 'Forest Moss Glazed', priceDiff: 0, hex: '#2B4234' },
      { id: 'sandstone', name: 'Fluted Warm Sandstone', priceDiff: 149, hex: '#DFD5C6' },
      { id: 'terracotta', name: 'Artisan Fluted Terracotta', priceDiff: 129, hex: '#C86D51' }
    ],
    highlights: [
      'NASA clean air study top performer',
      'Produces nocturnal oxygen for bedrooms',
      'Requires watering only once a month',
      'Silvery luminescent pastel leaves'
    ],
    reviews: [
      {
        author: 'Liam Ross',
        rating: 5,
        date: '1 week ago',
        verified: true,
        comment: 'Left it for 3 weeks while traveling and it looked even healthier when I returned. The pale silver hue is gorgeous.'
      }
    ]
  },
  {
    id: 'white-orchid',
    name: 'Cascading White Royal Orchid',
    botanicalName: 'Phalaenopsis amabilis "Cascade"',
    category: 'flowering',
    categoryLabel: 'Flowering Botanical',
    price: 1299,
    originalPrice: 1699,
    rating: 4.91,
    reviewCount: 54,
    badge: 'LONG BLOOMING',
    badgeType: 'featured',
    image: '/images/white-orchid.webp',
    description: 'An opulent arching spray of pristine porcelain white blooms with honey-gold throats, planted in genuine New Zealand sphagnum moss inside a crackle celadon ceramic bowl. Blooms last up to 3-4 months.',
    care: {
      light: 'Bright Filtered Indirect Light (East-facing preferred)',
      water: 'Run water through moss every 10-12 days; drain completely',
      humidity: '50% - 70%',
      difficulty: 'Moderate',
      petSafe: true,
      soil: 'New Zealand Sphagnum & Fir Bark'
    },
    dimensions: {
      height: '20" - 26"',
      potDiameter: '7" Celadon Crackle Bowl'
    },
    potOptions: [
      { id: 'celadon', name: 'Crackle Glaze Celadon', priceDiff: 0, hex: '#A8C3B4' },
      { id: 'sandstone', name: 'Fluted Warm Sandstone', priceDiff: 199, hex: '#DFD5C6' },
      { id: 'basalt', name: 'Matte Basalt Black', priceDiff: 249, hex: '#2A2E2B' }
    ],
    highlights: [
      'Blooms remain open for 12 to 16 continuous weeks',
      'Non-toxic and pet-safe for curiosity-prone pets',
      'Artisanal hand-glazed ceramic bowl',
      'Includes botanical bloom fertilizer drops'
    ],
    reviews: [
      {
        author: 'Beatrice Fontaine',
        rating: 5,
        date: '3 weeks ago',
        verified: true,
        comment: 'The sheer number of blossoms on this cascade is unbelievable. It brings such serene elegance to our console table.'
      }
    ]
  },
  {
    id: 'ceramic-planters',
    name: 'Artisan Fluted Ceramic Planter Trio',
    botanicalName: 'Lyndra Atelier Collection',
    category: 'pots',
    categoryLabel: 'Designer Planters',
    price: 1499,
    originalPrice: 1899,
    rating: 4.98,
    reviewCount: 88,
    badge: 'HANDCRAFTED',
    badgeType: 'bestseller',
    image: '/images/ceramic-planters.webp',
    description: 'Hand-thrown by master ceramists using high-fire stoneware. Set of three distinct geometric pots featuring fluted sandstone, warm porous terracotta, and matte volcanic basalt. Complete with drainage holes and rubber protective pads.',
    care: {
      light: 'Indoor & Outdoor Safe (Frost Resistant)',
      water: 'High-flow built-in drainage hole with matching saucer',
      humidity: 'Non-porous glaze resists algae & mineral buildup',
      difficulty: 'Durable Stoneware',
      petSafe: true,
      soil: 'Suitable for all houseplants, succulents, and herbs'
    },
    dimensions: {
      height: 'Set of 3: 5.5", 7.5", 9.5"',
      potDiameter: 'S (5.5"), M (7.5"), L (9.5")'
    },
    potOptions: [
      { id: 'trio', name: 'Mixed Architectural Trio (As Shown)', priceDiff: 0, hex: '#C86D51' },
      { id: 'sandstone-all', name: 'All Sandstone Fluted', priceDiff: 199, hex: '#DFD5C6' },
      { id: 'basalt-all', name: 'All Matte Basalt Black', priceDiff: 249, hex: '#2A2E2B' }
    ],
    highlights: [
      'Heavyweight artisanal stoneware clay body',
      'Precision drainage hole with included silicone plug and mesh screen',
      'Subtle tactile fluted ridges crafted by hand',
      'Scratch-free felt pads on bases'
    ],
    reviews: [
      {
        author: 'Gideon Hayes',
        rating: 5,
        date: '1 week ago',
        verified: true,
        comment: 'Substantial, heavy, and the textures are pure tactile luxury. Better quality than anything from high-end decor boutiques.'
      }
    ]
  },
  {
    id: 'plant-care-set',
    name: 'Bespoke Botanical Care & Elixir Set',
    botanicalName: 'Lyndra Horticultural Essentials',
    category: 'care',
    categoryLabel: 'Plant Nutrition & Tools',
    price: 899,
    originalPrice: 1199,
    rating: 4.96,
    reviewCount: 142,
    badge: 'STAFF PICK',
    badgeType: 'special',
    image: '/images/plant-care-set.webp',
    description: 'A master collection for the discerning indoor gardener. Includes our cold-pressed organic botanical foliage elixir in an amber apothecary misting bottle, a solid polished brass precision spout watering can, and forged carbon steel pruning shears.',
    care: {
      light: 'Store in cool ambient room temperature',
      water: 'Elixir: dilute 1 dropper per 500ml water or spray foliage',
      humidity: 'Elixir provides micronutrient ionic hydration',
      difficulty: 'Universal Plant Compatibility',
      petSafe: true,
      soil: 'Safe for all tropicals, aroids, and succulents'
    },
    dimensions: {
      height: 'Gift Boxed Set (12" x 10" x 5")',
      potDiameter: '250ml Amber Glass + 1L Brass Can'
    },
    potOptions: [
      { id: 'brass-classic', name: 'Solid Polished Brass & Amber Glass', priceDiff: 0, hex: '#D4AF37' },
      { id: 'black-matte', name: 'Matte Gunmetal & Smoked Glass', priceDiff: 149, hex: '#333333' }
    ],
    highlights: [
      '100% Organic cold-pressed cold-extracted sea kelp & neem elixir',
      'Solid heavy-gauge brass watering can with non-drip gooseneck spout',
      'Hand-forged carbon steel micro-snips for clean surgical pruning',
      'Packaged in an embossed foil presentation gift box'
    ],
    reviews: [
      {
        author: 'Vivienne Scott',
        rating: 5,
        date: '4 days ago',
        verified: true,
        comment: 'My plants have exploded with new glossy leaves since using this mist! The brass watering can is so pretty it sits permanently on my coffee table.'
      }
    ]
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Curations', count: 11 },
  { id: 'rare', name: 'Rare Botanicals', count: 2 },
  { id: 'indoor', name: 'Indoor Foliage', count: 3 },
  { id: 'low-light', name: 'Low Light & Purifying', count: 2 },
  { id: 'pet-friendly', name: 'Pet Friendly', count: 2 },
  { id: 'flowering', name: 'Flowering & Bonsai', count: 2 },
  { id: 'pots', name: 'Ceramics & Planters', count: 1 },
  { id: 'care', name: 'Botanical Care', count: 1 }
];

export const QUIZ_QUESTIONS = [
  {
    id: 'light',
    question: 'What kind of sunlight does your space receive?',
    options: [
      { label: 'Bright Indirect / Morning Sun', value: 'bright', note: 'Near large sunny windows or skylights', icon: 'sun' },
      { label: 'Moderate / Filtered Ambient', value: 'moderate', note: 'A few feet back from window or bright room', icon: 'cloud-sun' },
      { label: 'Low Light / Office Lighting', value: 'low', note: 'North-facing rooms, interior corners, bathrooms', icon: 'moon' }
    ]
  },
  {
    id: 'care',
    question: 'How often do you prefer to water and care for plants?',
    options: [
      { label: 'Low Maintenance (Forgetful Gardener)', value: 'easy', note: 'Water once or twice a month, highly resilient', icon: 'feather' },
      { label: 'Regular Care (Weekend Ritual)', value: 'regular', note: 'Water once every 7 to 10 days', icon: 'droplet' },
      { label: 'Plant Enthusiast (Hands-on Love)', value: 'expert', note: 'Mist daily, inspect leaves, groom meticulously', icon: 'sparkles' }
    ]
  },
  {
    id: 'priority',
    question: 'What is your primary living priority?',
    options: [
      { label: 'Safe for Curious Pets (Cats & Dogs)', value: 'pets', note: '100% non-toxic botanical species', icon: 'heart' },
      { label: 'Showstopping Living Art Statement', value: 'statement', note: 'Exotic variegation & architectural scale', icon: 'gem' },
      { label: 'Serene Bedroom Air Purifier', value: 'purifier', note: 'Filters toxins & releases night oxygen', icon: 'wind' }
    ]
  }
];

export const CARE_GUIDES = [
  {
    id: 'variegated-care',
    title: 'The Art of Preserving White Variegation',
    category: 'Collector Masterclass',
    readTime: '4 min read',
    excerpt: 'Variegated leaves lack chlorophyll in white sectors. Discover the precise balance of luminous indirect light, silica feeding, and watering to prevent browning.',
    tag: 'Rare Plants'
  },
  {
    id: 'low-light-oasis',
    title: 'Styling Greenery in Low-Light Apartments',
    category: 'Interior Botany',
    readTime: '3 min read',
    excerpt: 'You do not need south-facing windows to cultivate a luxuriant indoor jungle. Here are the 5 resilient architectural species that thrive in gentle ambient light.',
    tag: 'Indoor Living'
  },
  {
    id: 'potting-mastery',
    title: 'Why Handcrafted Stoneware Keeps Roots Healthy',
    category: 'Pottery & Science',
    readTime: '5 min read',
    excerpt: 'The breathability of unglazed vs glazed ceramic: how the capillary pore structure of clay prevents root rot and regulates soil temperature year-round.',
    tag: 'Craft & Science'
  }
];

export const PLANT_DOCTOR_FAQ = [
  {
    query: 'Why are the edges of my leaves turning yellow or brown?',
    diagnosis: 'Typically caused by either irregular watering, municipal tap water salts/fluoride, or low ambient humidity below 45%.',
    prescription: 'Allow the top 2 inches of soil to dry before watering. Switch to filtered or distilled water, and use our Botanical Misting Elixir twice weekly.'
  },
  {
    query: 'How can I encourage more pink or white variegation on my plant?',
    diagnosis: 'Variegation is light-dependent. If placed in dark corners, the plant compensates by producing green chlorophyll.',
    prescription: 'Move the plant 2–3 feet from an east or filtered south window. Maintain 12–14 hours of bright indirect light or add an aesthetic warm grow light.'
  },
  {
    query: 'Which plants are completely safe for my cat or dog?',
    diagnosis: 'Many tropical plants contain calcium oxalate crystals. However, species like Calathea Orbifolia, Boston Ferns, and Phalaenopsis Orchids are completely non-toxic.',
    prescription: 'Choose plants marked with our "100% Pet Safe" badge. You can also filter our catalog directly using the Pet-Friendly tab.'
  },
  {
    query: 'How does Lyndra Garden safely ship living plants in winter and summer?',
    diagnosis: 'Standard transit can shock tropical foliage.',
    prescription: 'Every Lyndra Garden shipment is packed in customized climate-tested honeycomb insulated boxes with multi-day heat/cool packs and root stabilization cages.'
  }
];
