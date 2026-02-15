// app/category/[slug]/CategoryClient.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  FiChevronRight,
  FiChevronLeft,
  FiSearch,
  FiUser,
  FiShoppingCart,
  FiHeart,
  FiCamera,
  FiBattery,
  FiEdit2,
  FiCpu,
  FiStar,
  FiFilter,
  FiX,
  FiGlobe,
  FiMail,
  FiShare2,
} from "react-icons/fi";
import {
  HiOutlineLightningBolt,
  HiOutlinePhotograph,
  HiOutlineChip,
  HiOutlineDatabase,
  HiOutlineTag,
  HiOutlineMenu,
  HiOutlineCreditCard,
} from "react-icons/hi";
import {
  IoGameControllerOutline,
  IoWatchOutline,
  IoHeadsetOutline,
} from "react-icons/io5";
import {
  MdOutlinePayments,
  MdOutlineAccountBalanceWallet,
  MdOutlineLabel,
  MdOutlineMemory,
  MdOutlineStorage,
  MdOutlineShoppingCart,
} from "react-icons/md";
import {
  FaBolt,
  FaFire,
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import AuthModal from "../../components/AuthModal";
import { Product, CategoryClientProps, FilterState } from "@/types";

// Mock product data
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

const CategoryClient: React.FC<CategoryClientProps> = ({
  category,
  initialSearchParams,
  slug,
}) => {
  const router = useRouter();
  const pathname = usePathname();

  // State
  const [searchQuery, setSearchQuery] = useState(initialSearchParams.q || "");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isFilterMobileOpen, setIsFilterMobileOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<"login" | "register">(
    "register",
  );

  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    brands: Array.isArray(initialSearchParams.brand)
      ? initialSearchParams.brand
      : initialSearchParams.brand
        ? [initialSearchParams.brand]
        : [],
    ram: Array.isArray(initialSearchParams.ram)
      ? initialSearchParams.ram
      : initialSearchParams.ram
        ? [initialSearchParams.ram]
        : [],
    storage: Array.isArray(initialSearchParams.storage)
      ? initialSearchParams.storage
      : initialSearchParams.storage
        ? [initialSearchParams.storage]
        : [],
    minPrice: initialSearchParams.minPrice
      ? parseInt(initialSearchParams.minPrice)
      : 0,
    maxPrice: initialSearchParams.maxPrice
      ? parseInt(initialSearchParams.maxPrice)
      : 2000,
  });

  const [sortBy, setSortBy] = useState(initialSearchParams.sort || "popular");
  const [currentPage, setCurrentPage] = useState(
    initialSearchParams.page ? parseInt(initialSearchParams.page) : 1,
  );
  const [priceRange, setPriceRange] = useState({ min: 0, max: 2000 });
  const productsPerPage = 12;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter and sort products
  const filteredProducts = products.filter((product: Product) => {
    // Search query filter
    if (
      searchQuery &&
      !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !product?.brand?.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // Brand filter
    if (
      filters?.brands?.length > 0 &&
      !filters.brands.includes(product?.brand || "")
    ) {
      return false;
    }

    // RAM filter
    if (filters.ram.length > 0) {
      const productRam: any = product?.specs?.ram;
      if (!filters.ram.some((ram) => productRam.includes(ram))) {
        return false;
      }
    }

    // Storage filter
    if (filters.storage.length > 0) {
      const productStorage: any = product?.specs?.storage;
      if (
        !filters.storage.some((storage) => productStorage.includes(storage))
      ) {
        return false;
      }
    }

    // Price filter
    if (product.price < filters.minPrice || product.price > filters.maxPrice) {
      return false;
    }

    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "newest":
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      case "rating":
        return b.rating - a.rating;
      default: // popular
        return b.reviewCount - a.reviewCount;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage,
  );

  // Update URL with filters
  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);

    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (updatedFilters.brands.length)
      params.set("brand", updatedFilters.brands.join(","));
    if (updatedFilters.ram.length)
      params.set("ram", updatedFilters.ram.join(","));
    if (updatedFilters.storage.length)
      params.set("storage", updatedFilters.storage.join(","));
    if (updatedFilters.minPrice > 0)
      params.set("minPrice", updatedFilters.minPrice.toString());
    if (updatedFilters.maxPrice < 2000)
      params.set("maxPrice", updatedFilters.maxPrice.toString());
    if (sortBy !== "popular") params.set("sort", sortBy);
    if (currentPage > 1) params.set("page", currentPage.toString());

    router.push(`${pathname}?${params.toString()}`);
  };

  const toggleBrand = (brand: string) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    updateFilters({ brands: newBrands });
    setCurrentPage(1);
  };

  const toggleRam = (ram: string) => {
    const newRam = filters.ram.includes(ram)
      ? filters.ram.filter((r) => r !== ram)
      : [...filters.ram, ram];
    updateFilters({ ram: newRam });
    setCurrentPage(1);
  };

  const toggleStorage = (storage: string) => {
    const newStorage = filters.storage.includes(storage)
      ? filters.storage.filter((s) => s !== storage)
      : [...filters.storage, storage];
    updateFilters({ storage: newStorage });
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setFilters({
      brands: [],
      ram: [],
      storage: [],
      minPrice: 0,
      maxPrice: 2000,
    });
    setSearchQuery("");
    setSortBy("popular");
    setCurrentPage(1);
    router.push(pathname);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters({});
  };

  const openAuthModal = (view: "login" | "register") => {
    setAuthModalView(view);
    setIsAuthModalOpen(true);
    setIsMobileMenuOpen(false);
  };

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
      <main className="max-w-360 mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 py-4 sm:py-6">
        {/* Breadcrumbs & Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm">
            <Link href="/" className="text-[#61896f] hover:underline">
              Home
            </Link>
            <FiChevronRight className="text-[#61896f] text-sm" />
            <Link
              href="/category/electronics"
              className="text-[#61896f] hover:underline"
            >
              Electronics
            </Link>
            <FiChevronRight className="text-[#61896f] text-sm" />
            <span className="text-[#111813] font-semibold">
              {category.name}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <span className="text-xs sm:text-sm text-[#61896f] whitespace-nowrap">
              Showing {paginatedProducts.length} of {filteredProducts.length}{" "}
              products
            </span>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsFilterMobileOpen(true)}
              className="lg:hidden flex items-center gap-2 px-3 py-2 bg-white border border-[#f0f4f2] rounded-lg text-sm font-medium"
            >
              <FiFilter className="text-[#61896f]" />
              Filters
              {(filters.brands.length > 0 ||
                filters.ram.length > 0 ||
                filters.storage.length > 0) && (
                <span className="bg-[#2bee6c] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {filters.brands.length +
                    filters.ram.length +
                    filters.storage.length}
                </span>
              )}
            </button>

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                updateFilters({});
              }}
              className="text-xs sm:text-sm border border-[#f0f4f2] rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 focus:ring-[#2bee6c] focus:border-[#2bee6c] bg-white"
            >
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 xl:w-72 shrink-0">
            <div className="bg-white rounded-xl border border-[#f0f4f2] p-5 xl:p-6 sticky top-24">
              <div className="flex items-center justify-between mb-5 xl:mb-6">
                <h3 className="text-base xl:text-lg font-bold">Filters</h3>
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-[#2bee6c] hover:underline uppercase tracking-wider"
                >
                  Clear All
                </button>
              </div>

              {/* Brand Filter */}
              <div className="mb-6 xl:mb-8">
                <h4 className="text-sm font-bold text-[#111813] mb-3 xl:mb-4 flex items-center gap-2">
                  <HiOutlineTag className="text-lg" /> Brand
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                  {brands.map((brand) => (
                    <label
                      key={brand}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.brands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="h-4 w-4 xl:h-5 xl:w-5 rounded border-[#dbe6df] text-[#2bee6c] focus:ring-[#2bee6c] focus:ring-offset-0"
                      />
                      <span className="text-xs xl:text-sm text-[#111813] group-hover:text-[#2bee6c] transition-colors">
                        {brand}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6 xl:mb-8">
                <h4 className="text-sm font-bold text-[#111813] mb-3 xl:mb-4 flex items-center gap-2">
                  <MdOutlinePayments className="text-lg" /> Price Range
                </h4>
                <div className="px-2">
                  <div className="relative h-1.5 w-full bg-[#f0f4f2] rounded-full mb-6">
                    <div
                      className="absolute inset-y-0 bg-[#2bee6c] rounded-full"
                      style={{
                        left: `${(filters.minPrice / 2000) * 100}%`,
                        right: `${100 - (filters.maxPrice / 2000) * 100}%`,
                      }}
                    />
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      value={filters.minPrice}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        if (value < filters.maxPrice) {
                          updateFilters({ minPrice: value });
                        }
                      }}
                      className="absolute top-1/2 -translate-y-1/2 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#2bee6c] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-sm"
                    />
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      value={filters.maxPrice}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        if (value > filters.minPrice) {
                          updateFilters({ maxPrice: value });
                        }
                      }}
                      className="absolute top-1/2 -translate-y-1/2 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#2bee6c] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-sm"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#61896f]">
                      ${filters.minPrice}
                    </span>
                    <span className="text-xs font-medium text-[#61896f]">
                      ${filters.maxPrice}
                    </span>
                  </div>
                </div>
              </div>

              {/* RAM Filter */}
              <div className="mb-6 xl:mb-8">
                <h4 className="text-sm font-bold text-[#111813] mb-3 xl:mb-4 flex items-center gap-2">
                  <MdOutlineMemory className="text-lg" /> RAM
                </h4>
                <div className="flex flex-wrap gap-2">
                  {ramOptions.map((ram) => (
                    <button
                      key={ram}
                      onClick={() => toggleRam(ram)}
                      className={`px-2 xl:px-3 py-1 xl:py-1.5 text-xs xl:text-sm font-medium rounded-lg border-2 transition-colors ${
                        filters.ram.includes(ram)
                          ? "border-[#2bee6c] bg-[#2bee6c]/10 text-[#2bee6c] font-bold"
                          : "border-[#f0f4f2] text-[#61896f] hover:border-[#2bee6c]"
                      }`}
                    >
                      {ram}
                    </button>
                  ))}
                </div>
              </div>

              {/* Storage Filter */}
              <div>
                <h4 className="text-sm font-bold text-[#111813] mb-3 xl:mb-4 flex items-center gap-2">
                  <MdOutlineStorage className="text-lg" /> Storage
                </h4>
                <div className="space-y-2">
                  {storageOptions.map((storage) => (
                    <label
                      key={storage}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.storage.includes(storage)}
                        onChange={() => toggleStorage(storage)}
                        className="h-4 w-4 xl:h-5 xl:w-5 rounded border-[#dbe6df] text-[#2bee6c] focus:ring-[#2bee6c] focus:ring-offset-0"
                      />
                      <span className="text-xs xl:text-sm text-[#111813]">
                        {storage}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filter Sidebar */}
          <div
            className={`
            lg:hidden fixed inset-0 z-50 bg-black/50 transition-opacity
            ${isFilterMobileOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}
          `}
          >
            <div
              className={`
              absolute right-0 top-0 h-full w-75 bg-white shadow-xl transition-transform duration-300
              ${isFilterMobileOpen ? "translate-x-0" : "translate-x-full"}
            `}
            >
              <div className="p-4 border-b border-[#f0f4f2] flex items-center justify-between">
                <h3 className="text-lg font-bold">Filters</h3>
                <button onClick={() => setIsFilterMobileOpen(false)}>
                  <FiX className="text-2xl" />
                </button>
              </div>
              <div className="p-4 overflow-y-auto h-[calc(100%-73px)]">
                {/* Brand Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-[#111813] mb-3">
                    Brand
                  </h4>
                  <div className="space-y-2">
                    {brands.map((brand) => (
                      <label key={brand} className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={filters.brands.includes(brand)}
                          onChange={() => toggleBrand(brand)}
                          className="h-5 w-5 rounded border-[#dbe6df] text-[#2bee6c]"
                        />
                        <span className="text-sm">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-[#111813] mb-3">
                    Price Range
                  </h4>
                  <div className="px-2">
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      value={filters.minPrice}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          minPrice: parseInt(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                    <div className="flex justify-between mt-2">
                      <span>${filters.minPrice}</span>
                      <span>${filters.maxPrice}</span>
                    </div>
                  </div>
                </div>

                {/* RAM Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-[#111813] mb-3">RAM</h4>
                  <div className="flex flex-wrap gap-2">
                    {ramOptions.map((ram) => (
                      <button
                        key={ram}
                        onClick={() => toggleRam(ram)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border-2 ${
                          filters.ram.includes(ram)
                            ? "border-[#2bee6c] bg-[#2bee6c]/10 text-[#2bee6c]"
                            : "border-[#f0f4f2] text-[#61896f]"
                        }`}
                      >
                        {ram}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Storage Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-[#111813] mb-3">
                    Storage
                  </h4>
                  <div className="space-y-2">
                    {storageOptions.map((storage) => (
                      <label key={storage} className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={filters.storage.includes(storage)}
                          onChange={() => toggleStorage(storage)}
                          className="h-5 w-5 rounded border-[#dbe6df] text-[#2bee6c]"
                        />
                        <span className="text-sm">{storage}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    updateFilters(filters);
                    setIsFilterMobileOpen(false);
                  }}
                  className="w-full bg-[#2bee6c] py-3 rounded-lg font-bold"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {paginatedProducts.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-[#f0f4f2]">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-[#61896f] mb-4">
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-[#2bee6c] px-6 py-2 rounded-lg font-bold text-sm"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                  {paginatedProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      className="group bg-white rounded-lg sm:rounded-xl border border-[#f0f4f2] overflow-hidden hover:shadow-xl hover:border-[#2bee6c]/30 transition-all duration-300"
                    >
                      <div className="relative aspect-square bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
                        {product.isNew && (
                          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#2bee6c] text-[#111813] text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full uppercase tracking-wider z-10">
                            New Arrival
                          </div>
                        )}
                        {product.isSale && (
                          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-red-500 text-white text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full uppercase tracking-wider z-10">
                            Sale -{product.salePercent}%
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
                      <div className="p-3 sm:p-4 lg:p-5">
                        <p className="text-[8px] sm:text-[10px] font-bold text-[#2bee6c] uppercase mb-1">
                          {product.brand}
                        </p>
                        <h3 className="text-sm sm:text-base font-bold text-[#111813] mb-2 group-hover:text-[#2bee6c] transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                        {product?.specs && (
                          <div className="flex flex-wrap gap-2 sm:gap-3 mb-3">
                            {Object.entries(product?.specs)
                              .slice(0, 3)
                              .map(([key, value]) => (
                                <span
                                  key={key}
                                  className="flex items-center gap-0.5 sm:gap-1 text-[9px] sm:text-[11px] font-medium text-[#61896f]"
                                >
                                  {key === "ram" && (
                                    <MdOutlineMemory className="text-xs sm:text-sm" />
                                  )}
                                  {key === "storage" && (
                                    <MdOutlineStorage className="text-xs sm:text-sm" />
                                  )}
                                  {key === "camera" && (
                                    <FiCamera className="text-xs sm:text-sm" />
                                  )}
                                  {key === "battery" && (
                                    <FiBattery className="text-xs sm:text-sm" />
                                  )}
                                  {key === "processor" && (
                                    <FiCpu className="text-xs sm:text-sm" />
                                  )}
                                  {value}
                                </span>
                              ))}
                          </div>
                        )}
                        <div className="flex items-center gap-1 mb-3">
                          {renderStars(product.rating)}
                          <span className="text-[9px] sm:text-xs text-[#61896f] ml-1">
                            ({product.reviewCount})
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-auto">
                          <div>
                            <p className="text-base sm:text-lg font-bold text-[#111813]">
                              ${product.price.toFixed(2)}
                            </p>
                            {product.originalPrice && (
                              <p className="text-[10px] sm:text-xs text-[#61896f] line-through">
                                ${product.originalPrice.toFixed(2)}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              // Add to cart logic
                            }}
                            className="bg-[#2bee6c] hover:bg-[#2bee6c]/80 text-[#111813] p-1.5 sm:p-2 rounded-lg transition-colors flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-bold"
                          >
                            <MdOutlineShoppingCart className="text-base sm:text-lg" />
                            <span className="hidden xs:inline">Add</span>
                          </button>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                {/* Pagination section remains the same */}
              </>
            )}
          </div>
        </div>
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialView={authModalView}
      />
    </>
  );
};

export default CategoryClient;
