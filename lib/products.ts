import type { Product } from "./store-context";

export const products: Product[] = [
  {
    id: "1",
    title: "Minimal Desk Lamp",
    price: 79.99,
    image: "/vercel.svg",
    category: "Lighting",
    rating: 4.5,
    description:
      "A sleek, adjustable desk lamp with a brushed brass finish. Perfect for focused task lighting with a warm ambient glow. Features touch-dimming and USB charging port.",
    stock: 10,
  },
  {
    id: "2",
    title: "Oak Writing Desk",
    price: 349.99,
    image: "/vercel.svg",
    category: "Furniture",
    rating: 4.7,
    description:
      "Handcrafted solid oak writing desk with hidden cable management and a single drawer. Scandinavian-inspired design that blends with any modern workspace.",
    stock: 5,
  },
  {
    id: "3",
    title: "Ceramic Planter Set",
    price: 34.99,
    image: "/vercel.svg",
    category: "Decor",
    rating: 4.8,
    description:
      "Set of three matte ceramic planters in graduated sizes. Includes drainage holes and bamboo saucers. Available in sand, charcoal, and sage.",
    stock: 25,
  },
  {
    id: "4",
    title: "Linen Throw Blanket",
    price: 89.99,
    image: "/vercel.svg",
    category: "Textiles",
    rating: 4.6,
    description:
      "Stonewashed Belgian linen throw with fringed edges. Lightweight, breathable, and incredibly soft. Gets softer with every wash.",
    stock: 15,
  },
  {
    id: "5",
    title: "Walnut Wall Shelf",
    price: 64.99,
    image: "/vercel.svg",
    category: "Furniture",
    rating: 4.3,
    description:
      "Floating wall shelf made from solid walnut with invisible mounting hardware. Holds up to 25 lbs. Comes with a matching leather strap accent.",
    stock: 18,
  },
  {
    id: "6",
    title: "Concrete Clock",
    price: 49.99,
    image: "/vercel.svg",
    category: "Decor",
    rating: 4.4,
    description:
      "Minimalist wall clock cast from concrete with brass hands and indices. Silent quartz movement. A statement piece for any room.",
    stock: 12,
  },
  {
    id: "7",
    title: "Cotton Canvas Tote",
    price: 28.99,
    image: "/vercel.svg",
    category: "Accessories",
    rating: 4.2,
    description:
      "Heavy-duty organic cotton canvas tote with reinforced handles and an inner zip pocket. Perfect for daily errands or as a market bag.",
    stock: 40,
  },
  {
    id: "8",
    title: "Stoneware Mug Set",
    price: 42.99,
    image: "/vercel.svg",
    category: "Kitchen",
    rating: 4.9,
    description:
      "Set of four hand-thrown stoneware mugs with reactive glaze. Each piece is unique. Microwave and dishwasher safe. 12oz capacity.",
    stock: 20,
  },
  {
    id: "9",
    title: "Brass Candle Holder",
    price: 39.99,
    image: "/vercel.svg",
    category: "Decor",
    rating: 4.5,
    description:
      "Pair of solid brass candle holders with a brushed finish. Fits standard taper candles. Develops a beautiful patina over time.",
    stock: 22,
  },
  {
    id: "10",
    title: "Wool Area Rug",
    price: 199.99,
    image: "/vercel.svg",
    category: "Textiles",
    rating: 4.7,
    description:
      "Hand-woven New Zealand wool area rug in a neutral geometric pattern. Naturally stain-resistant and incredibly durable. Available in 5x7 and 8x10.",
    stock: 8,
  },
  {
    id: "11",
    title: "Glass Terrarium",
    price: 54.99,
    image: "/vercel.svg",
    category: "Decor",
    rating: 4.6,
    description:
      "Geometric glass terrarium with brass-finished frame. Create your own mini ecosystem with succulents or air plants. Includes drainage pebbles.",
    stock: 14,
  },
  {
    id: "12",
    title: "Bamboo Desk Organizer",
    price: 24.99,
    image: "/vercel.svg",
    category: "Accessories",
    rating: 4.1,
    description:
      "Modular bamboo desk organizer with compartments for pens, cards, and small items. Sustainable and naturally antimicrobial.",
    stock: 30,
  },
];

export const categories = [
  "All",
  "Furniture",
  "Lighting",
  "Decor",
  "Textiles",
  "Kitchen",
  "Accessories",
];
