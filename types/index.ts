// types/index.ts
// export interface Product {
//   id: number;
//   category: string;
//   title: string;
//   price: number;
//   originalPrice?: number;
//   rating: number;
//   reviewCount: number;
//   image: string;
//   imageAlt: string;
//   isHot?: boolean;
// }

export interface Category {
  id: number;
  name: string;
  image: string;
  imageAlt: string;
}

export interface TrustBadge {
  id: number;
  icon: string;
  title: string;
  description: string;
}

// Types
export interface Product {
  id: number;
  brand?: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  imageAlt: string;
  category: string;
  tags?: string[];
  specs?: {
    [key: string]: string;
  };
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isSale?: boolean;
  salePercent?: number;
  isHot?: boolean;
}

export interface FilterState {
  brands: string[];
  ram: string[];
  storage: string[];
  minPrice: number;
  maxPrice: number;
}

export interface CategoryClientProps {
  category: {
    name: string;
    description: string;
    breadcrumbs: Array<{ name: string; href: string }>;
  };
  initialSearchParams: any;
  slug: string;
}
