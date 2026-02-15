// app/product/[id]/ProductClient.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  FiChevronRight,
  FiChevronLeft,
  FiHeart,
  FiCamera,
  FiBattery,
  FiCpu,
  FiTruck,
  FiShield,
  FiStar,
  FiChevronDown,
} from "react-icons/fi";
import {
  MdOutlineMemory,
  MdOutlineStorage,
  MdOutlineShoppingCart,
  MdOutlineVerified,
  MdOutlineLocalShipping,
} from "react-icons/md";
import { FaStar, FaRegStar, FaStarHalfAlt, FaBolt } from "react-icons/fa";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";
import AuthModal from "../../components/AuthModal";

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  description: string;
  longDescription: string;
  category: string;
  tags: string[];
  colors?: Array<{ name: string; value: string; active?: boolean }>;
  storage?: Array<{ size: string; description: string; active?: boolean }>;
  specs: Record<string, string>;
  highlights?: Array<{ label: string; value: string }>;
  ratingBreakdown?: Record<number, number>;
  images: {
    main: string;
    thumbnails: string[];
    alts: Record<string, string>;
  };
}

interface SimilarProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: string;
  image: string;
  imageAlt: string;
  specs: Record<string, string>;
  isNew?: boolean;
  isSale?: boolean;
  salePercent?: number;
}

interface ProductClientProps {
  product: Product;
  similarProducts: SimilarProduct[];
}

const ProductClient: React.FC<ProductClientProps> = ({
  product,
  similarProducts,
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.findIndex((c) => c.active) || 0,
  );
  const [selectedStorage, setSelectedStorage] = useState(
    product.storage?.findIndex((s) => s.active) || 0,
  );
  const [activeTab, setActiveTab] = useState(0);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedQty, setSelectedQty] = useState(1);
  const [thumbnailScroll, setThumbnailScroll] = useState(0);
  const thumbnailContainerRef = useRef<HTMLDivElement>(null);

  const tabs = [
    "Product Details",
    "Specifications",
    `Reviews (${product.reviewCount})`,
    "FAQs",
  ];

  const renderStars = (rating: number, size: "sm" | "md" | "lg" = "md") => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const sizeClasses = {
      sm: "text-xs sm:text-sm",
      md: "text-sm sm:text-base",
      lg: "text-base sm:text-lg md:text-xl",
    };

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <FaStar key={i} className={`text-[#2bee6c] ${sizeClasses[size]}`} />,
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <FaStarHalfAlt
            key={i}
            className={`text-[#2bee6c] ${sizeClasses[size]}`}
          />,
        );
      } else {
        stars.push(
          <FaRegStar
            key={i}
            className={`text-[#dbe6df] ${sizeClasses[size]}`}
          />,
        );
      }
    }
    return stars;
  };

  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };

  const getSpecIcon = (key: string) => {
    switch (key) {
      case "ram":
        return (
          <MdOutlineMemory className="text-[#61896f] text-sm sm:text-base" />
        );
      case "storage":
        return (
          <MdOutlineStorage className="text-[#61896f] text-sm sm:text-base" />
        );
      case "camera":
        return <FiCamera className="text-[#61896f] text-sm sm:text-base" />;
      case "battery":
        return <FiBattery className="text-[#61896f] text-sm sm:text-base" />;
      case "processor":
        return <FiCpu className="text-[#61896f] text-sm sm:text-base" />;
      default:
        return null;
    }
  };

  const scrollThumbnails = (direction: "left" | "right") => {
    if (thumbnailContainerRef.current) {
      const container = thumbnailContainerRef.current;
      const scrollAmount = 104; // Width of thumbnail (80px) + gap (24px)
      const newScroll = direction === "left" 
        ? thumbnailScroll - scrollAmount 
        : thumbnailScroll + scrollAmount;
      
      container.scrollTo({
        left: newScroll,
        behavior: "smooth"
      });
      setThumbnailScroll(newScroll);
    }
  };

  const showThumbnailArrows = product.images.thumbnails.length > 3;

  return (
    <>
      <main className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 py-4 sm:py-6">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm mb-6 sm:mb-8">
          <Link href="/" className="text-[#61896f] hover:underline">
            Home
          </Link>
          <FiChevronRight className="text-[#61896f] text-sm" />
          <Link
            href={`/category/${product.category.toLowerCase()}`}
            className="text-[#61896f] hover:underline"
          >
            {product.category}
          </Link>
          <FiChevronRight className="text-[#61896f] text-sm" />
          <span className="text-[#111813] font-semibold line-clamp-1">
            {product.name}
          </span>
        </nav>

        {/* Product Main Section */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 xl:gap-12">
          {/* Left: Image Gallery */}
          <div className="w-full lg:w-1/2 space-y-3 sm:space-y-4">
            {/* Main Image */}
            <div className="bg-white rounded-xl sm:rounded-2xl border border-[#f0f4f2] p-4 sm:p-6 lg:p-8 flex items-center justify-center aspect-square">
              <img
                src={
                  product.images.thumbnails[selectedImage] ||
                  product.images.main
                }
                alt={product.images.alts.main}
                className="max-h-full max-w-full object-contain hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Thumbnail Slider - Fixed to show exactly 3 images */}
            <div className="relative px-6">
              {/* Thumbnail Container */}
              <div
                ref={thumbnailContainerRef}
                className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {product.images.thumbnails.map((thumb, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-[80px] sm:w-[100px] h-[80px] sm:h-[100px] bg-white rounded-lg sm:rounded-xl border-2 transition-all p-1 ${
                      selectedImage === index
                        ? "border-[#2bee6c]"
                        : "border-[#f0f4f2] hover:border-[#2bee6c]/50"
                    }`}
                  >
                    <img
                      src={thumb}
                      alt={`Thumbnail ${index + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>

              {/* Scroll Arrows - Show only if more than 3 thumbnails */}
              {showThumbnailArrows && (
                <>
                  <button
                    onClick={() => scrollThumbnails("left")}
                    className="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 shadow-md border border-[#f0f4f2] hover:bg-[#2bee6c] hover:text-white transition-colors"
                    aria-label="Previous thumbnails"
                  >
                    <HiOutlineChevronLeft className="text-lg" />
                  </button>
                  <button
                    onClick={() => scrollThumbnails("right")}
                    className="absolute right-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 shadow-md border border-[#f0f4f2] hover:bg-[#2bee6c] hover:text-white transition-colors"
                    aria-label="Next thumbnails"
                  >
                    <HiOutlineChevronRight className="text-lg" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4 sm:gap-5 lg:gap-6">
            {/* Brand & Title */}
            <div>
              {product.isNew && (
                <span className="inline-block px-2 sm:px-3 py-1 bg-[#2bee6c]/10 text-[#2bee6c] text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider mb-2 sm:mb-3">
                  New Release
                </span>
              )}
              <p className="text-[10px] sm:text-xs font-bold text-[#2bee6c] uppercase mb-1">
                {product.brand}
              </p>
              <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-[#111813] mb-3 break-words">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex gap-0.5">
                  {renderStars(product.rating)}
                </div>
                <span className="text-xs sm:text-sm text-[#61896f]">
                  {product.reviewCount.toLocaleString()} reviews
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="border-t border-[#f0f4f2] pt-4">
              <p className="text-xs sm:text-sm text-[#61896f] mb-1">Price</p>
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111813]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-sm sm:text-base text-[#61896f] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="text-xs sm:text-sm bg-red-100 text-red-600 px-2 py-1 rounded-full font-bold">
                      -
                      {Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100,
                      )}
                      %
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#111813] mb-3">
                  Color:{" "}
                  <span className="font-normal text-[#61896f] capitalize">
                    {product.colors[selectedColor]?.name}
                  </span>
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color, index) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(index)}
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full transition-all ${
                        selectedColor === index
                          ? "ring-2 ring-[#2bee6c] ring-offset-2"
                          : "ring-1 ring-[#f0f4f2] hover:ring-[#2bee6c]"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Storage Selector */}
            {product.storage && product.storage.length > 0 && (
              <div>
                <div className="flex justify-between items-center mb-3">
                  <p className="text-xs sm:text-sm font-bold text-[#111813]">
                    Storage
                  </p>
                  <Link
                    href="#"
                    className="text-xs text-[#2bee6c] hover:underline"
                  >
                    Size Guide
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {product.storage.map((item, index) => (
                    <button
                      key={item.size}
                      onClick={() => setSelectedStorage(index)}
                      className={`px-2 sm:px-3 py-2 sm:py-3 rounded-lg border-2 text-center transition-all ${
                        selectedStorage === index
                          ? "border-[#2bee6c] bg-[#2bee6c]/10"
                          : "border-[#f0f4f2] hover:border-[#2bee6c]"
                      }`}
                    >
                      <p className="text-xs sm:text-sm font-bold">
                        {item.size}
                      </p>
                      <p className="text-[8px] sm:text-[10px] text-[#61896f]">
                        {item.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#111813] mb-3">
                Quantity
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedQty(Math.max(1, selectedQty - 1))}
                  className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-[#f0f4f2] rounded-lg flex items-center justify-center text-lg font-bold hover:border-[#2bee6c] transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold">
                  {selectedQty}
                </span>
                <button
                  onClick={() => setSelectedQty(selectedQty + 1)}
                  className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-[#f0f4f2] rounded-lg flex items-center justify-center text-lg font-bold hover:border-[#2bee6c] transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              <button className="bg-[#2bee6c] hover:bg-[#2bee6c]/80 text-[#111813] font-bold py-3 sm:py-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
                <FaBolt className="text-base sm:text-lg" />
                Buy Now
              </button>
              <button className="bg-white border-2 border-[#2bee6c] hover:bg-[#2bee6c]/10 text-[#111813] font-bold py-3 sm:py-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
                <MdOutlineShoppingCart className="text-base sm:text-lg" />
                Add to Cart
              </button>
            </div>

            {/* Wishlist */}
            <button className="flex items-center justify-center gap-2 text-[#61896f] hover:text-red-500 transition-colors py-2 text-sm">
              <FiHeart className="text-lg" />
              Add to Wishlist
            </button>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 border-t border-[#f0f4f2] pt-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#f0f4f2] rounded-lg flex items-center justify-center text-[#2bee6c]">
                  <MdOutlineLocalShipping className="text-lg sm:text-xl" />
                </div>
                <div className="text-[10px] sm:text-xs leading-tight">
                  <p className="font-bold text-[#111813]">Free Delivery</p>
                  <p className="text-[#61896f]">Order before 12pm</p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#f0f4f2] rounded-lg flex items-center justify-center text-[#2bee6c]">
                  <MdOutlineVerified className="text-lg sm:text-xl" />
                </div>
                <div className="text-[10px] sm:text-xs leading-tight">
                  <p className="font-bold text-[#111813]">1 Year Warranty</p>
                  <p className="text-[#61896f]">Official Indonesia</p>
                </div>
              </div>
            </div>

            {/* Quick Specs */}
            {product.specs && (
              <div className="bg-[#f0f4f2]/50 rounded-xl p-3 sm:p-4">
                <p className="text-xs font-bold text-[#111813] mb-2 sm:mb-3">
                  Key Specifications
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  {Object.entries(product.specs)
                    .slice(0, 4)
                    .map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center gap-1 sm:gap-2"
                      >
                        {getSpecIcon(key)}
                        <span className="text-[10px] sm:text-xs text-[#61896f]">
                          {key}:{" "}
                          <span className="font-bold text-[#111813]">
                            {value}
                          </span>
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-10 sm:mt-12 lg:mt-16 border-t border-[#f0f4f2] pt-8">
          {/* Tab Headers */}
          <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 border-b border-[#f0f4f2] mb-6 overflow-x-auto no-scrollbar">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                onClick={() => setActiveTab(index)}
                className={`pb-3 sm:pb-4 border-b-2 font-bold text-xs sm:text-sm whitespace-nowrap transition-colors ${
                  activeTab === index
                    ? "border-[#2bee6c] text-[#111813]"
                    : "border-transparent text-[#61896f] hover:text-[#2bee6c]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-75">
            {/* Product Details Tab - Fixed side by side on desktop */}
            {activeTab === 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Left Column - Description */}
                <div className="space-y-4">
                  <h3 className="text-lg sm:text-xl font-bold text-[#111813]">
                    The ultimate flagship experience.
                  </h3>
                  <p className="text-sm sm:text-base text-[#61896f] leading-relaxed">
                    {product.description}
                  </p>
                  <p className="text-sm sm:text-base text-[#61896f] leading-relaxed">
                    {product.longDescription}
                  </p>

                  {/* Highlights */}
                  {product.highlights && product.highlights.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-4">
                      {product.highlights.map((highlight, index) => (
                        <div
                          key={index}
                          className="p-3 sm:p-4 bg-white rounded-lg border border-[#f0f4f2]"
                        >
                          <p className="text-[#2bee6c] font-bold text-lg sm:text-xl">
                            {highlight.value}
                          </p>
                          <p className="text-[10px] sm:text-xs text-[#61896f] uppercase tracking-tighter">
                            {highlight.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Column - Specs Chart */}
                <div className="bg-white rounded-xl border border-[#f0f4f2] overflow-hidden">
                  <div className="bg-[#f0f4f2] px-4 sm:px-6 py-3 border-b border-[#f0f4f2]">
                    <h4 className="font-bold text-[#111813] text-sm sm:text-base">
                      Technical Specifications
                    </h4>
                  </div>
                  <div className="divide-y divide-[#f0f4f2]">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex px-4 sm:px-6 py-3">
                        <span className="w-1/3 font-bold text-[#61896f] capitalize text-xs sm:text-sm">
                          {key}
                        </span>
                        <span className="w-2/3 text-[#111813] text-xs sm:text-sm">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Specifications Tab */}
            {activeTab === 1 && (
              <div className="bg-white rounded-xl border border-[#f0f4f2] overflow-hidden max-w-3xl">
                <div className="bg-[#f0f4f2] px-4 sm:px-6 py-3 border-b border-[#f0f4f2]">
                  <h4 className="font-bold text-[#111813] text-sm sm:text-base">
                    Complete Specifications
                  </h4>
                </div>
                <div className="divide-y divide-[#f0f4f2]">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex px-4 sm:px-6 py-3">
                      <span className="w-1/3 font-bold text-[#61896f] capitalize text-xs sm:text-sm">
                        {key}
                      </span>
                      <span className="w-2/3 text-[#111813] text-xs sm:text-sm">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews Tab - Fixed with proper progress bars */}
            {activeTab === 2 && (
              <div className="bg-[#f0f4f2] rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                  {/* Rating Summary */}
                  <div className="lg:w-1/3 text-center lg:text-left space-y-4">
                    <div>
                      <span className="text-4xl sm:text-5xl font-black text-[#111813]">
                        {product.rating}
                      </span>
                      <span className="text-lg sm:text-xl text-[#61896f] font-medium">
                        /5
                      </span>
                    </div>
                    <div className="flex justify-center lg:justify-start gap-0.5">
                      {renderStars(product.rating, "lg")}
                    </div>
                    <p className="text-xs sm:text-sm text-[#61896f]">
                      Based on {product.reviewCount.toLocaleString()} verified reviews
                    </p>
                    <button className="bg-[#2bee6c] hover:bg-[#2bee6c]/80 text-[#111813] px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-bold text-sm transition-colors">
                      Write a Review
                    </button>
                  </div>

                  {/* Rating Breakdown - Fixed with proper progress bars */}
                  <div className="flex-1 w-full space-y-4">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const percentage = product.ratingBreakdown?.[star] || 0;
                      return (
                        <div key={star} className="flex items-center gap-3">
                          <span className="text-sm font-bold text-[#111813] w-4">
                            {star}
                          </span>
                          <span className="text-xs text-[#61896f] w-8">star</span>
                          <div className="flex-1 h-4 bg-white rounded-full overflow-hidden border border-[#dbe6df]">
                            <div
                              className="h-full bg-[#2bee6c] transition-all duration-300 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-[#61896f] w-12 text-right">
                            {percentage}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* FAQs Tab */}
            {activeTab === 3 && (
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-white rounded-xl border border-[#f0f4f2] p-4 sm:p-6">
                  <h4 className="font-bold text-[#111813] text-sm sm:text-base mb-2">
                    Is this device waterproof?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#61896f]">
                    Yes, the {product.name} has an IP68 rating, making it
                    resistant to water up to 1.5 meters for 30 minutes.
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-[#f0f4f2] p-4 sm:p-6">
                  <h4 className="font-bold text-[#111813] text-sm sm:text-base mb-2">
                    Does it support wireless charging?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#61896f]">
                    Yes, it supports 50W fast wireless charging with compatible
                    chargers.
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-[#f0f4f2] p-4 sm:p-6">
                  <h4 className="font-bold text-[#111813] text-sm sm:text-base mb-2">
                    What's included in the box?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#61896f]">
                    The box includes the device, USB-C charging cable, SIM
                    ejector tool, and documentation. Note: Charger sold
                    separately.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="mt-10 sm:mt-12 lg:mt-16">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#111813]">
                You might also like
              </h2>
              <Link
                href={`/category/${product.category.toLowerCase()}`}
                className="text-xs sm:text-sm font-bold text-[#2bee6c] hover:underline flex items-center gap-1"
              >
                View All
                <FiChevronRight className="text-sm sm:text-base" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
              {similarProducts.map((similar) => (
                <Link
                  key={similar.id}
                  href={`/product/${similar.id}`}
                  className="group bg-white rounded-lg sm:rounded-xl border border-[#f0f4f2] overflow-hidden hover:shadow-xl hover:border-[#2bee6c]/30 transition-all duration-300"
                >
                  <div className="relative aspect-square bg-gray-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
                    {similar.isNew && (
                      <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#2bee6c] text-[#111813] text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full uppercase tracking-wider z-10">
                        New
                      </div>
                    )}
                    {similar.isSale && (
                      <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-red-500 text-white text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full uppercase tracking-wider z-10">
                        Sale -{similar.salePercent}%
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
                      src={similar.image}
                      alt={similar.imageAlt}
                      className="object-contain h-full w-full group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3 sm:p-4">
                    <p className="text-[8px] sm:text-[10px] font-bold text-[#2bee6c] uppercase mb-1">
                      {similar.brand}
                    </p>
                    <h3 className="text-xs sm:text-sm font-bold text-[#111813] mb-2 group-hover:text-[#2bee6c] transition-colors line-clamp-2">
                      {similar.name}
                    </h3>

                    {/* Specs Icons */}
                    <div className="flex flex-wrap gap-2 sm:gap-3 mb-2">
                      {Object.entries(similar.specs)
                        .slice(0, 3)
                        .map(([key, value]) => (
                          <span
                            key={key}
                            className="flex items-center gap-0.5 sm:gap-1 text-[8px] sm:text-[10px] font-medium text-[#61896f]"
                          >
                            {getSpecIcon(key)}
                            {value}
                          </span>
                        ))}
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                      {renderStars(similar.rating, "sm")}
                      <span className="text-[8px] sm:text-[10px] text-[#61896f] ml-1">
                        ({similar.reviewCount})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <p className="text-sm sm:text-base font-bold text-[#111813]">
                        {formatPrice(similar.price)}
                      </p>
                      {similar.originalPrice && (
                        <p className="text-[8px] sm:text-[10px] text-[#61896f] line-through">
                          {formatPrice(similar.originalPrice)}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialView="login"
      />
    </>
  );
};

export default ProductClient;