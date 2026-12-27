import { Product } from '../types';

const imagePath = (filename: string) => `${import.meta.env.BASE_URL}src/assets/images/${filename}`;

export const HERO_IMAGE = {
  src: imagePath('hero_garage_wreath_1798255288141.jpg'),
  alt: 'Fresh evergreen wreaths hanging on a painted pegboard above a weathered wooden workbench in the Bauman family garage',
};

export const PICKUP_WINDOWS = [
  'Wednesday Evening (5:00 PM – 7:00 PM)',
  'Saturday Morning (9:00 AM – 12:00 PM)',
  'Sunday Afternoon (1:00 PM – 4:00 PM)',
  'Flexible — Call or Text to Arrange',
];

export const SEASONAL_ROTATION = [
  {
    season: 'Spring',
    months: 'Mar – May',
    greens: 'Flowering quince, pussy willow, boxwood clippings & moss-lined pots.',
  },
  {
    season: 'Summer',
    months: 'Jun – Aug',
    greens: 'Garden herbs, dried hydrangeas, lavender bundles & porch fern planters.',
  },
  {
    season: 'Fall',
    months: 'Sep – Nov',
    greens: 'Ornamental grasses, rosehips, bittersweet vines, pinecones & harvest urns.',
  },
  {
    season: 'Winter',
    months: 'Dec – Feb',
    greens: 'Backyard balsam, western cedar, birch poles, magnolia & winterberries.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'classic-balsam-winterberry',
    name: 'Classic Balsam & Winterberry',
    category: 'wreaths',
    categoryLabel: 'Wreaths',
    image: imagePath('product_balsam_wreath_1798255288771.jpg'),
    imageAlt: 'Handmade balsam fir and white pine wreath with red winterberries, sugar pinecones, and dark forest green velvet ribbon',
    basePrice: 54,
    summary: 'Backyard balsam fir, white pine, pinecones & red winterberry.',
    description:
      'Hand-wrapped on a sturdy wire frame in my garage using balsam fir and white pine boughs hand-procured right from my own backyard. Finished with gathered pinecones, bright winterberries, and a hand-tied velvet ribbon. I am happy to weave in clippings or pinecones from your own yard too.',
    materials: ['Backyard balsam fir', 'Backyard white pine tips', 'Gathered winterberries', 'Hand-picked pinecones', 'Velvet ribbon bow'],
    careTip: 'Mist lightly once a week on sheltered doors. Outdoors in cold weather it stays fragrant for 6 to 8 weeks.',
    ribbonChoices: ['Forest Green Velvet', 'Deep Burgundy Velvet', 'Oatmeal Linen', 'No Ribbon'],
    options: [
      { id: '20in', label: '20-inch Standard', dimensions: '20" finished diameter', price: 54 },
      { id: '24in', label: '24-inch Front Door', dimensions: '24" finished diameter', price: 68 },
      { id: '30in', label: '30-inch Statement', dimensions: '30" finished diameter', price: 88 },
    ],
    availabilityNote: 'Foraged from my backyard',
  },
  {
    id: 'nordic-cedar-eucalyptus',
    name: 'Western Cedar & Eucalyptus',
    category: 'wreaths',
    categoryLabel: 'Wreaths',
    image: imagePath('product_cedar_wreath_1798255288953.jpg'),
    imageAlt: 'Asymmetrical handmade wreath with blue-green cedar, seeded eucalyptus, juniper berries, and oatmeal linen ribbon',
    basePrice: 62,
    summary: 'Backyard red cedar, juniper berries & dried garden accents.',
    description:
      'A lighter, asymmetrical wreath pairing feathery cedar and dusty-blue juniper hand-gathered from my own backyard with garden-dried foliage. Wired with a natural oatmeal linen bow, and easy to customize with herbs, evergreens, or branches clipped from your own yard.',
    materials: ['Backyard red cedar', 'Backyard juniper sprigs', 'Dried garden foliage', 'Gathered mini cones', 'Woven oatmeal linen ribbon'],
    careTip: 'Hangs beautifully indoors or beneath a covered porch. The foliage dries gracefully in place with a soft sage tone.',
    ribbonChoices: ['Oatmeal Linen', 'Forest Green Velvet', 'Rustic Twine Only'],
    options: [
      { id: '20in', label: '20-inch Standard', dimensions: '20" finished diameter', price: 62 },
      { id: '24in', label: '24-inch Front Door', dimensions: '24" finished diameter', price: 76 },
    ],
    availabilityNote: 'Backyard small batch',
  },
  {
    id: 'hearthside-taper-centerpiece',
    name: 'Hearthside Table Centerpiece',
    category: 'centerpieces',
    categoryLabel: 'Centerpieces',
    image: imagePath('product_table_centerpiece_1798255289758.jpg'),
    imageAlt: 'Low elongated evergreen dining centerpiece in a matte stone oval vessel with two ivory beeswax taper candles',
    basePrice: 48,
    summary: 'Backyard fir, cedar & two ivory beeswax tapers in ceramic.',
    description:
      'Designed low enough for easy conversation across the dinner table. Set inside a reusable matte stone vessel filled with fir, cedar, dried pods, and winterberries hand-procured from my own backyard, surrounding two unscented ivory beeswax taper candles. Bring a favorite sprig or clipping from your yard and I will tuck it right in.',
    materials: ['Backyard fir & cedar', 'Gathered berries & cones', 'Dried backyard pods', 'Two ivory beeswax tapers', 'Reusable ceramic oval bowl'],
    careTip: 'Pour a quarter cup of cool water into the center every 2 to 3 days. Keep burning candles attended and trim wicks regularly.',
    options: [
      { id: '16in', label: '16-inch Table', dimensions: '16"L × 8"W bowl (2 tapers)', price: 48 },
      { id: '22in', label: '22-inch Banquet', dimensions: '22"L × 9"W bowl (2 tapers)', price: 64 },
    ],
    availabilityNote: 'Reusable ceramic dish',
  },
  {
    id: 'birch-redtwig-porch-pot',
    name: 'Birch & Red Twig Porch Pot',
    category: 'pots',
    categoryLabel: 'Outdoor Pots',
    image: imagePath('product_birch_porch_pot_1798255290020.jpg'),
    imageAlt: 'Tall winter porch planter in matte charcoal pot with three white birch poles, red twig dogwood, spruce tips, and frosted cones',
    basePrice: 74,
    summary: 'Backyard birch poles, red twig dogwood & fresh spruce.',
    description:
      'Built to flank front steps through the entire winter season. Weighted securely in a matte charcoal planter with white birch poles, arching red twig dogwood, spruce tips, drooping pine, and pinecones hand-procured from my own property. I can also add branches or tall stems cut from your own yard.',
    materials: ['Backyard birch poles', 'Red twig dogwood branches', 'Hand-cut spruce & pine', 'Gathered pinecones', 'Weighted outdoor planter'],
    careTip: 'Water thoroughly when setting outside; once temperatures freeze, the arrangement locks securely in place until spring.',
    options: [
      { id: '12in', label: '12-inch Pot', dimensions: 'Approx. 34" overall height', price: 74 },
      { id: '15in', label: '15-inch Grand Pot', dimensions: 'Approx. 42" overall height', price: 96 },
      { id: 'drop-in', label: 'Drop-In Insert Only', dimensions: 'Fits your existing 12" urn', price: 56 },
    ],
    availabilityNote: 'Single or matching pair',
  },
  {
    id: 'magnolia-brass-urn',
    name: 'Magnolia & Brass Winter Urn',
    category: 'pots',
    categoryLabel: 'Outdoor Pots',
    image: imagePath('product_iron_urn_pot_1798255290183.jpg'),
    imageAlt: 'Cast-iron style footed winter urn filled with green cedar, white pine, glossy magnolia leaves, pinecones, and antique brass bells',
    basePrice: 82,
    summary: 'Backyard cedar, magnolia leaves & antique brass accents.',
    description:
      'An heirloom look for porch ledges and entryway columns. Arranged inside a weathered cast-iron style footed urn with sweeping cedar, white pine, glossy magnolia leaves, and pinecones hand-gathered from my own backyard, accented with quiet antique brass bells. Drop off trimmings from your yard if you want a personal touch.',
    materials: ['Backyard cedar & white pine', 'Hand-cut magnolia branches', 'Gathered pinecones', 'Muted brass bell clusters', 'Weathered iron-look footed urn'],
    careTip: 'Best under covered entries or sheltered steps so the magnolia foliage holds its warm sheen all winter long.',
    options: [
      { id: 'full-urn', label: 'Complete Footed Urn', dimensions: 'Approx. 22"H × 20"W', price: 82 },
      { id: 'insert-only', label: 'Urn Insert Only', dimensions: 'Fits your own porch urn', price: 58 },
    ],
    availabilityNote: 'Ready for pickup',
  },
];

export const CRAFT_STEPS = [
  {
    numeral: '01.',
    title: 'Hand-Procured All Year',
    body: 'Every season brings something different out of my backyard — spring branches, summer herbs and dried blooms, fall seed pods, and winter evergreens — all gathered by hand with zero warehouse stock.',
  },
  {
    numeral: '02.',
    title: 'Add Pieces From Your Own Yard',
    body: 'Have a favorite shrub, flower, vine, or evergreen growing at home? Drop off your own clippings at the garage any season and I will weave them seamlessly into your wreath, centerpiece, or pot.',
  },
  {
    numeral: '03.',
    title: 'Picked Up Right Next Door',
    body: 'Skip shipping boxes and crushed bows. Pull into my driveway during weekly garage hours, pick out your piece fresh off the pegboard, and pay easily at pickup.',
  },
];

export const GARAGE_DETAILS = {
  neighborhoodLabel: 'Haddonfield, NJ · North Garage Bay',
  addressDisplay: '28 Glover Ave, Haddonfield, NJ',
  phoneDisplay: '(XXX) XXX - XXXX',
  emailDisplay: 'hello@baumanwreaths.local',
  seasonNote: 'Open Year-Round · Items rotate with the seasons',
  hours: [
    { day: 'Wednesday', time: '5:00 PM – 7:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 12:00 PM' },
    { day: 'Sunday', time: '1:00 PM – 4:00 PM' },
  ],
};
