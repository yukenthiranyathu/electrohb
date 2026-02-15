// app/search/page.tsx
"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FiSearch, FiChevronRight, FiHeart } from "react-icons/fi";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import { Product } from "@/types";

const products: Product[] = [
  {
    id: 1,
    brand: "Apple",
    name: "iPhone 15 Pro Max",
    price: 1199.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAiI2OCHtjrxb4B-zRhv2_TJNcmCgalh_otTTwaD5ESos1tYUP_VsvPYcSBLQFDt4cEFgWCBzSsgFPTe5C4dsfZ2p-WzWspFDCUjNDYJpPMjQ9Z6UOuzWwjPyhASEFnYf9w37YaofnJDt1NOOabaY3Iz5nQPLGyZZe3UH6GT01NfPdMu9rB7iMhJLvndJ9VxupF9Yv5DRJUi9lpe0VQELcfaKRxg6xmmdD34IqsuvyUKUJBlRFSoY1BiKojKf05z3CAY8zBB5WTb_0",
    imageAlt: "Titanium gray flagship smartphone front and back view",
    category: "Smartphones",
    tags: ["5G", "Premium", "New Arrival"],
    specs: {
      ram: "8 GB",
      storage: "256 GB",
      camera: "48MP",
      battery: "4422mAh",
      processor: "A17 Pro",
    },
    rating: 4.8,
    reviewCount: 342,
    isNew: true,
  },
  {
    id: 2,
    brand: "Samsung",
    name: "Galaxy S24 Ultra",
    price: 1299.99,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEwxi75JrmRBcFbvDRy_QnU3GN2bGa05gAUBXByVsw726lRUb_UY3WP28tU6jMH2wCxYb_q9gp4qzJBqgo8qntFCtVzyRRBWTF3fVTKFsuXv7VrkfjnWmrLX4eXyqJmUvmiK2zZLg8pUFDctaod9Wut01t6Mfeh2n0Me8I1FgMJVGyk77Qa6ZBk_YFMPvBkGjnZsN5NwYLf0McM9duI0Kr3_7Pysx-3YwHowAieeLq2Dk9meQrD0aYGYoDIA2O79qIvlqfZyvAul4",
    imageAlt:
      "Sleek black android flagship smartphone with multiple camera lenses",
    category: "Smartphones",
    tags: ["5G", "Premium", "S Pen"],
    specs: {
      ram: "12 GB",
      storage: "512 GB",
      camera: "200MP",
      battery: "5000mAh",
      processor: "Snapdragon 8 Gen 3",
    },
    rating: 4.9,
    reviewCount: 256,
  },
  {
    id: 3,
    brand: "Google",
    name: "Pixel 8 Pro",
    price: 849.0,
    originalPrice: 999.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3KG6LUIK2hkuwe3BcEIlDh-rH4hQBiEnKe_oKQ4T_sMEJ9IcJ1sGFummF87CpMtnC70W7h-7sThlvhddk5R8wcvt3cP77fUpnmocPu2P7YwScXZEnR6iYVNrXY0f4SeJJwu7vZbr-bzGW4Jg2PXS1-_TNnNN0KFiAp9G7dQ6pJ6uMaqTVYlvWerF-TQVvzgdejqvsVKojkS0E2RC2Swjt5m4GsMSu2DvHEbjj00j6UMhCq068q6UViFUvCPnboE3TOgIErPAIYMQ",
    imageAlt: "Blue modern smartphone showing vibrant home screen",
    category: "Smartphones",
    tags: ["5G", "AI Features", "Sale -15%"],
    specs: {
      ram: "12 GB",
      storage: "128 GB",
      camera: "50MP",
      battery: "5050mAh",
      processor: "Tensor G3",
    },
    rating: 4.7,
    reviewCount: 189,
    isSale: true,
    salePercent: 15,
  },
  {
    id: 4,
    brand: "Apple",
    name: "iPhone 14 Plus",
    price: 799.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCnr_bz4rEOnhCU8-nqEuDYzW32MHylXsEZM5hA4SsazLbTIoH0O_ck-fzFR_LrFNEH3J_35K8Q6nSYK2OXRp52CBPk8XF2lbdNqDfm-W5OrpbGhEcjMM2eE_Dzm67XXG7ENWasRKa_Vv4HmeVPNITxOnPlXZGUwW9n9arzSQiqtdtZY4bL2p0k0Mj6-xgR7YLhmv49-9BpsKC6qwNAd7Y2E3UGU_I_iCzMFQT8rHqaF1noELS8bzqB3LuJrRTp8tjMDRB-eQHKcZA",
    imageAlt: "Matte black high end smartphone with triple camera system",
    category: "Smartphones",
    tags: ["5G", "A15 Bionic"],
    specs: {
      ram: "6 GB",
      storage: "128 GB",
      camera: "12MP",
      battery: "4323mAh",
      processor: "A15 Bionic",
    },
    rating: 4.6,
    reviewCount: 421,
  },
  {
    id: 5,
    brand: "Xiaomi",
    name: "Xiaomi 14 Ultra",
    price: 999.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC11gMP2pznhw7Mzpf4QoJ1VNhtBHiPMubNpNEp3rYrcFSeHsgaemMb1h5srJ-IuQniBn5QPILNu_Iup-VjW3hroruv8pbgV2_JbezDH2AV8eI75kEJmQTkM4LjeOzEjhsMBYB9mYkAfqf3ewOXV_PLiLpsAvzSIUFVWOby13dwc2S4fCQmrbsqL8Z1CXcOXswJpgiOa2DdVe10UY8HyXWTPkbMTynQq9snokVcGu2l4Rml_BVTzSF95sIN-pZTGM6TIxc2ZYTruCs",
    imageAlt: "Minimalist smartphone in white finish",
    category: "Smartphones",
    tags: ["5G", "Leica Camera"],
    specs: {
      ram: "16 GB",
      storage: "512 GB",
      camera: "50MP Quad",
      battery: "5000mAh",
      processor: "Snapdragon 8 Gen 3",
    },
    rating: 4.5,
    reviewCount: 98,
  },
  {
    id: 6,
    brand: "Samsung",
    name: "Galaxy A54 5G",
    price: 449.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuArkE6ixeJHOE4H6zx37ds9OLlvDQ9nfGCrUdq-EyTNdGIO3xlcPMyXEr9Klar2klaBYHQ6O8QJNgDNcBdUMHNs_j5V9SO04ZeEdvGijzZ64GeZYZjWta0HOACZaSPryX10pzM8Z-_Mw8XR-W7O9x-vb_1e7ysePYqiHj5mj1ptpJMhR97f8ucNVjIiaZ0txnamIqMrU_QCm5oS07X6Pq2Cu1dsaw242HGOd9HLIbN3o966HFCmqb1vbfvqQgvgn0G9Int5wW7mELw",
    imageAlt: "Light violet smartphone with smooth finish",
    category: "Smartphones",
    tags: ["5G", "Mid-range"],
    specs: {
      ram: "6 GB",
      storage: "128 GB",
      camera: "50MP",
      battery: "5000mAh",
      processor: "Exynos 1380",
    },
    rating: 4.4,
    reviewCount: 312,
  },
];

const brands = ["Apple", "Samsung", "Google", "Xiaomi", "OnePlus", "Motorola"];
const ramOptions = ["6 GB", "8 GB", "12 GB", "16 GB"];
const storageOptions = ["128 GB", "256 GB", "512 GB", "1 TB"];

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Simulate search filtering
    const results = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product?.brand?.toLowerCase().includes(query.toLowerCase()) ||
        product?.tags?.some((tag) =>
          tag.toLowerCase().includes(query.toLowerCase()),
        ),
    );
    setSearchResults(results);
    setLoading(false);
  }, [query]);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <FaStar key={i} className="text-yellow-400 text-xs sm:text-sm" />,
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <FaStarHalfAlt
            key={i}
            className="text-yellow-400 text-xs sm:text-sm"
          />,
        );
      } else {
        stars.push(
          <FaRegStar key={i} className="text-gray-300 text-xs sm:text-sm" />,
        );
      }
    }
    return stars;
  };

  return (
    <>
      <main className="max-w-1440 mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-6">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs sm:text-sm mb-4 sm:mb-6">
          <Link href="/" className="text-[#61896f] hover:underline">
            Home
          </Link>
          <FiChevronRight className="text-[#61896f]" />
          <span className="text-[#111813] font-semibold">Search Results</span>
        </div>

        {/* Search Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Search Results for "{query}"
          </h1>
          <p className="text-[#61896f]">
            {loading
              ? "Searching..."
              : `Found ${searchResults.length} products`}
          </p>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2bee6c]"></div>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-[#f0f4f2]">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2">No products found</h3>
            <p className="text-[#61896f] mb-4">
              Try different keywords or browse our categories
            </p>
            <Link
              href="/category/smartphones"
              className="inline-block bg-[#2bee6c] px-6 py-2 rounded-lg font-bold text-sm"
            >
              Browse Categories
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {searchResults.map((product: Product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group bg-white rounded-lg sm:rounded-xl border border-[#f0f4f2] overflow-hidden hover:shadow-xl hover:border-[#2bee6c]/30 transition-all duration-300"
              >
                <div className="relative aspect-square bg-gray-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
                  {product.isNew && (
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#2bee6c] text-[#111813] text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full uppercase tracking-wider z-10">
                      New
                    </div>
                  )}
                  {product.isSale && (
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-red-500 text-white text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full uppercase tracking-wider z-10">
                      Sale
                    </div>
                  )}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      // Add to wishlist logic
                    }}
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 text-[#61896f] hover:text-red-500 transition-colors z-10"
                  >
                    <FiHeart className="text-lg sm:text-xl" />
                  </button>
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="object-contain h-full w-full group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <p className="text-[8px] sm:text-[10px] font-bold text-[#2bee6c] uppercase mb-1">
                    {product.brand}
                  </p>
                  <h3 className="text-sm sm:text-base font-bold text-[#111813] mb-2 group-hover:text-[#2bee6c] transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-2">
                    {renderStars(product.rating)}
                    <span className="text-[9px] sm:text-xs text-[#61896f] ml-1">
                      ({product.reviewCount})
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-base sm:text-lg font-bold text-[#111813]">
                      ${product.price.toFixed(2)}
                    </p>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        // Add to cart logic
                      }}
                      className="bg-[#2bee6c] hover:bg-[#2bee6c]/80 text-[#111813] p-1.5 sm:p-2 rounded-lg transition-colors"
                    >
                      <MdOutlineShoppingCart className="text-base sm:text-lg" />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
