import type { Category } from "./category";
import type { User } from "./user";

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  image?: string | null;
  imageAlt?: string;
  category?: string;
};

export type PackageManager = Pick<User, "id" | "name"> & {
  image?: string | null;
  email?: string;
};

export type PackageStatus = "draft" | "published";

export type Package = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  category?: Category;
  pricePerPerson: number;
  minimumGuests?: number;
  image?: string;
  images?: string[];
  menuItems?: MenuItem[];
  manager?: PackageManager;
  isFeatured?: boolean;
  /** Missing status means a package created before drafts existed. */
  status?: PackageStatus;
  createdAt: string;
  updatedAt?: string;
};
