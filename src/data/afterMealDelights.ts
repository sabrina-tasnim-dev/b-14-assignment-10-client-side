import type { LucideIcon } from "lucide-react";
import { CakeSliceIcon, CoffeeIcon, CupSodaIcon } from "lucide-react";
import type { MenuCategory } from "@/types";

export type AfterMealCategory = MenuCategory & {
  icon: LucideIcon;
};

/**
 * Static "After Meal Delights" category content.
 * `image` is a public path from `public/images/`; swap this list for API
 * data later without touching the section components.
 * `imageFit: "contain"` keeps photos fully visible inside the shared 4:3
 * frame (letterboxed over one consistent frame background); `imageFit:
 * "cover"` fills the frame edge to edge.
 */
export const afterMealCategories: AfterMealCategory[] = [
  {
    id: "sweet-treats",
    name: "Sweet Treats",
    description: "Desserts, Cakes, Pastries and Sweets.",
    image: "/images/cat-9.jpg",
    imageAlt: "Assorted cupcakes, cakes and chocolate desserts",
    imageFit: "contain",
    icon: CakeSliceIcon,
  },
  {
    id: "coffee-tea",
    name: "Coffee & Tea",
    description: "Coffee and Tea varieties.",
    image: "/images/cat-11.jpg",
    imageAlt: "Iced coffee drinks topped with cream and chocolate",
    imageFit: "contain",
    icon: CoffeeIcon,
  },
  {
    id: "fresh-drinks",
    name: "Fresh Drinks",
    description: "Fresh Juices, Lemonade and Smoothies.",
    image: "/images/cat-10.jpg",
    imageAlt: "Fresh fruit juices with pineapple, orange and berries",
    imageFit: "contain",
    icon: CupSodaIcon,
  },
];
