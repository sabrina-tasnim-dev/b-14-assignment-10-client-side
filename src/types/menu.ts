export type MenuCategory = {
  id: string;
  name: string;
  description?: string;
  image?: string | null;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  slug?: string;
  href?: string;
};
