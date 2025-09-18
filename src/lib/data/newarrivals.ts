import type { Product } from "../types";

export const NEWARRIVALS_PRODUCTS: Product[] = [
  {
    id: "wireless-earbuds-pro",
    slug: "wireless-earbuds-pro",
    name: "Wireless Earbuds Pro",
    brand: "TechSound",
    category: "Electronics",
    subcategory: "Audio",
    image: "/images/earbuds-pro.jpg",
    quantity: 50,
    price: { original: 2999, discounted: 1999 },
    description: "Premium wireless earbuds with noise cancellation",
    ratings: { average: 4.5, count: 128 },
    status: "active"
  }
]