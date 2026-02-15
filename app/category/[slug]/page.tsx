// app/category/[slug]/page.tsx
import { notFound } from "next/navigation";
import CategoryClient from "./CategoryClient";

// This would typically come from your API/database
const categories = {
  smartphones: {
    name: "Smartphones",
    description: "Latest smartphones with cutting-edge technology",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Electronics", href: "/category/electronics" },
      { name: "Smartphones", href: "/category/smartphones" },
    ],
  },
  laptops: {
    name: "Laptops",
    description: "Powerful laptops for work and play",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Electronics", href: "/category/electronics" },
      { name: "Laptops", href: "/category/laptops" },
    ],
  },
  audio: {
    name: "Audio & Video",
    description: "Premium audio equipment for the best sound experience",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Electronics", href: "/category/electronics" },
      { name: "Audio & Video", href: "/category/audio" },
    ],
  },
  watches: {
    name: "Smartwatches",
    description: "Smart wearables for a connected lifestyle",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Electronics", href: "/category/electronics" },
      { name: "Watches", href: "/category/watches" },
    ],
  },
  gaming: {
    name: "Gaming",
    description: "Gear up with the latest gaming technology",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Electronics", href: "/category/electronics" },
      { name: "Gaming", href: "/category/gaming" },
    ],
  },
  accessories: {
    name: "Accessories",
    description: "Essential accessories for your devices",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Electronics", href: "/category/electronics" },
      { name: "Accessories", href: "/category/accessories" },
    ],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>; // Note: params is now a Promise
  searchParams: Promise<{
    // searchParams is also a Promise
    q?: string;
    brand?: string | string[];
    ram?: string | string[];
    storage?: string | string[];
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps) {
  // Await both params and searchParams
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const category = categories[slug as keyof typeof categories];

  if (!category) {
    notFound();
  }

  return (
    <CategoryClient
      category={category}
      initialSearchParams={resolvedSearchParams}
      slug={slug}
    />
  );
}
