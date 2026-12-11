export interface CategorySpec {
  id: string;
  slug: "groceries" | "fast-food" | "stationery" | "restaurants" | "laundry";
  number: string;
  name: string;
  headline: string;
  description: string;
  ctaLabel: string;
  imagePath: string;
  imageAlt: string;
  accentStyle: "green" | "orange" | "amber" | "crimson" | "neutral";
  highlights: string[];
  workflowNote: string;
}

export const MARKETPLACE_CATEGORIES: CategorySpec[] = [
  {
    id: "groceries",
    slug: "groceries",
    number: "01",
    name: "Groceries",
    headline: "Fresh Essentials, Delivered to Your Door.",
    description:
      "Shop everyday groceries from participating neighbourhood stores. Find fresh produce, dairy, bakery products, packaged foods, kitchen essentials, beverages, and household supplies in one place.",
    ctaLabel: "Explore Groceries",
    imagePath: "/images/cat-groceries.png",
    imageAlt: "Fresh vegetables, fruits, milk bottle, grains, and kitchen essentials in a woven grocery basket",
    accentStyle: "green",
    highlights: [
      "Fruits",
      "Vegetables",
      "Milk and dairy",
      "Eggs",
      "Bakery products",
      "Rice and grains",
      "Pulses",
      "Flour and spices",
      "Snacks",
      "Beverages",
      "Packaged foods",
      "Household cleaning products",
      "Personal care",
      "Baby essentials",
    ],
    workflowNote: "Shop live inventory from neighbourhood kirana and grocery stores with doorstep delivery or self-pickup.",
  },
  {
    id: "fast-food",
    slug: "fast-food",
    number: "02",
    name: "Fast Food",
    headline: "Quick Bites. Big Cravings.",
    description:
      "Discover quick meals and delicious snacks from nearby fast-food outlets. Explore customizable food options, combinations, and popular quick-service meals.",
    ctaLabel: "Explore Fast Food",
    imagePath: "/images/cat-fast-food.png",
    imageAlt: "Burgers, crispy fries, pizza slice, and wraps served fresh on a warm tabletop",
    accentStyle: "orange",
    highlights: [
      "Burgers",
      "Pizza",
      "Sandwiches",
      "Wraps",
      "Rolls",
      "Momos",
      "Fries",
      "Nuggets",
      "Snacks",
      "Meal combos",
      "Shakes",
      "Beverages",
      "Desserts",
    ],
    workflowNote: "Customize item variants and add-ons directly inside the BazaarGo Android app before placing your order.",
  },
  {
    id: "stationery",
    slug: "stationery",
    number: "03",
    name: "Stationery",
    headline: "Everything for Learning and Working.",
    description:
      "Find the essentials you need for school, college, creative projects, and office work from nearby stationery businesses.",
    ctaLabel: "Explore Stationery",
    imagePath: "/images/cat-stationery.png",
    imageAlt: "Notebooks, pens, colored pencils, watercolor brushes, geometry tools, and folders on a tidy desk",
    accentStyle: "neutral",
    highlights: [
      "Pens",
      "Pencils",
      "Notebooks",
      "Registers",
      "Books",
      "Geometry boxes",
      "Art supplies",
      "Paints and brushes",
      "Files and folders",
      "Printing paper",
      "School supplies",
      "College essentials",
      "Office accessories",
    ],
    workflowNote: "Quickly restock exam supplies, craft sets, and desk accessories from nearby stationery outlets.",
  },
  {
    id: "restaurants",
    slug: "restaurants",
    number: "04",
    name: "Food and Restaurants",
    headline: "Discover Meals Worth Exploring.",
    description:
      "Explore nearby restaurants and their menus. From Indian thalis and biryani to regional cuisines, breakfast, main courses, and desserts, discover meals for every occasion.",
    ctaLabel: "Explore Restaurants",
    imagePath: "/images/cat-restaurants.png",
    imageAlt: "Authentic Indian thali and fragrant biryani in ceramic and copper bowls on a restaurant dining table",
    accentStyle: "crimson",
    highlights: [
      "North Indian meals",
      "South Indian food",
      "Thalis",
      "Biryani",
      "Rice dishes",
      "Curries",
      "Breakfast",
      "Starters",
      "Regional cuisine",
      "Desserts",
      "Beverages",
      "Family meals",
    ],
    workflowNote: "Browse full dine-in menus prepared by participating local kitchens and track status updates in-app.",
  },
  {
    id: "laundry",
    slug: "laundry",
    number: "05",
    name: "Laundry Services",
    headline: "Fresh Clothes. Less Hassle.",
    description:
      "Find nearby laundry providers and book everyday garment-care services. Choose washing, ironing, dry cleaning, and other available services with convenient pickup and return scheduling.",
    ctaLabel: "Explore Laundry",
    imagePath: "/images/cat-laundry.png",
    imageAlt: "Neatly folded pressed cotton shirts, fresh bath towels, and a woven laundry hamper",
    accentStyle: "amber",
    highlights: [
      "Regular washing",
      "Wash and iron",
      "Ironing",
      "Dry cleaning",
      "Blanket cleaning",
      "Bedding care",
      "Delicate garment care",
      "Express laundry where available",
      "Pickup scheduling",
      "Return delivery",
    ],
    workflowNote: "Pick your pickup date and time slot, review weight/price adjustments transparently, and verify return via QR.",
  },
];

export function getCategoryBySlug(slug: string): CategorySpec | undefined {
  return MARKETPLACE_CATEGORIES.find((cat) => cat.slug === slug);
}
