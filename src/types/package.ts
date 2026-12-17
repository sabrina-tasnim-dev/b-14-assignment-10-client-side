import type { Category } from "./category";

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
};

export type Package = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  category?: Category;
  pricePerPerson: number;
  image?: string;
  menuItems?: MenuItem[];
  isFeatured?: boolean;
  createdAt: string;
  updatedAt?: string;
};
