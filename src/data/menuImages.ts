/**
 * Shared local food-image mapping for package menu items.
 *
 * Images live in `public/images/food/` (new files only). Existing project
 * assets are reused where they already fit. Every file below is a
 * CC BY 2.0 photo from Openverse/Flickr unless noted; attribution:
 *
 * - biryani-1 "Vegetable Biryani" — gagandeepsapra
 *   https://www.flickr.com/photos/17983554@N00/5276421343
 * - biryani-2 "Biryani" — Rebel with a Nikon :)
 *   https://www.flickr.com/photos/73986357@N00/202208025
 * - chicken-curry-1 "Chicken Curry" — rovingI
 *   https://www.flickr.com/photos/70522326@N00/1453447361
 * - chicken-curry-2 "Fennel flavoured chicken curry" — rovingI
 *   https://www.flickr.com/photos/70522326@N00/1580932146
 * - samosa-1 "samosa di verdure" — cristina.sanvito
 *   https://www.flickr.com/photos/40385177@N07/9316387431
 * - samosa-2 "Samosa" — konradfoerstner
 *   https://www.flickr.com/photos/31166238@N02/10614395664
 * - naan-1 "Naan Bread" — CeresB
 *   https://www.flickr.com/photos/37054091@N06/6116740954
 * - fried-rice-1 "honey moon fried rice" — Geoff Peters 604
 *   https://www.flickr.com/photos/54359128@N00/3010144552
 * - salad-1 "Fresh Green Salad" — Prayitno
 *   https://www.flickr.com/photos/34128007@N04/13328172145
 * - soup-1 "Tomato Soup with some Chickpeas in it" — emmadiscovery
 *   https://www.flickr.com/photos/8174757@N02/6973566295
 * - roast-chicken-1 "Roast chicken" — prague.czech.photo
 *   https://www.flickr.com/photos/99424477@N04/15341412949
 * - kebab-1 "Donner Kebab, Cologne, Germany" — Alex Kehr
 *   https://www.flickr.com/photos/52612760@N00/1057919169
 * - tea-1 "cup of tea" — motograf
 *   https://www.flickr.com/photos/10599173@N03/1071219987
 * - cake-1 "Chocolate cake" — CeresB
 *   https://www.flickr.com/photos/37054091@N06/6114035576
 * - dessert / coffee / juice reuse existing project assets
 *   (`public/images/cat-9.jpg`, `cat-11.jpg`, `cat-10.jpg`).
 *
 * Frequent foods carry up to 2 variations; the variation is picked from a
 * stable hash of the manager id (falling back to the package id), so the
 * same package always shows the same photo after a refresh.
 */

const FOOD_IMAGES: Record<string, string[]> = {
  biryani: ["/images/food/biryani-1.jpg", "/images/food/biryani-2.jpg"],
  "chicken curry": [
    "/images/food/chicken-curry-1.jpg",
    "/images/food/chicken-curry-2.jpg",
  ],
  samosa: ["/images/food/samosa-1.jpg", "/images/food/samosa-2.jpg"],
  naan: ["/images/food/naan-1.jpg"],
  "fried rice": ["/images/food/fried-rice-1.jpg"],
  salad: ["/images/food/salad-1.jpg"],
  soup: ["/images/food/soup-1.jpg"],
  "roast chicken": ["/images/food/roast-chicken-1.jpg"],
  kebab: ["/images/food/kebab-1.jpg"],
  tea: ["/images/food/tea-1.jpg"],
  cake: ["/images/food/cake-1.jpg"],
  dessert: ["/images/cat-9.jpg"],
  coffee: ["/images/cat-11.jpg"],
  juice: ["/images/cat-10.jpg"],
};

const ALIASES: Record<string, string> = {
  "chicken biryani": "biryani",
  "beef biryani": "biryani",
  "mutton biryani": "biryani",
  "kacchi biryani": "biryani",
  "chicken masala": "chicken curry",
  "chicken gravy": "chicken curry",
  "butter chicken": "chicken curry",
  "chicken korma": "chicken curry",
  samosas: "samosa",
  "garlic naan": "naan",
  "butter naan": "naan",
  "egg fried rice": "fried rice",
  "vegetable fried rice": "fried rice",
  "green salad": "salad",
  "garden salad": "salad",
  "fresh salad": "salad",
  "tomato soup": "soup",
  "roasted chicken": "roast chicken",
  "chicken roast": "roast chicken",
  kebabs: "kebab",
  "shish kebab": "kebab",
  "seekh kebab": "kebab",
  "doner kebab": "kebab",
  barbecue: "kebab",
  bbq: "kebab",
  "milk tea": "tea",
  "black tea": "tea",
  "hot tea": "tea",
  "chocolate cake": "cake",
  desserts: "dessert",
  sweet: "dessert",
  sweets: "dessert",
  "hot coffee": "coffee",
  juices: "juice",
  "fresh juice": "juice",
  "fruit juice": "juice",
  "soft drink": "juice",
  "soft drinks": "juice",
  drinks: "juice",
  beverage: "juice",
  beverages: "juice",
};

function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

function stableIndex(seed: string, length: number): number {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) | 0;
  }
  return Math.abs(hash) % length;
}

/**
 * Returns a local image for a menu item name, or `null` when no suitable
 * image exists (the card then shows the food name only).
 * `seed` should be the manager id (or package id) for stable variation.
 */
export function resolveMenuItemImage(
  name: string,
  seed?: string | null
): string | null {
  const key = normalizeName(name);
  const variations = FOOD_IMAGES[key] ?? FOOD_IMAGES[ALIASES[key] ?? ""];

  if (!variations || variations.length === 0) return null;
  if (variations.length === 1) return variations[0];

  const stableSeed =
    seed && seed.length > 0 ? seed : key;
  return variations[stableIndex(stableSeed, variations.length)];
}
