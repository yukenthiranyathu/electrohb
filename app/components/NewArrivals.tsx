// components/NewArrivals.tsx
"use client";

import React, { useRef } from "react";
import ProductCard from "./ProductCard";
import { Product } from "@/types";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const products: Product[] = [
  {
    id: 1,
    category: "Mobile Phones",
    name: "Titanium X Pro 5G - 256GB",
    price: 1099.0,
    originalPrice: 1299.0,
    rating: 4,
    reviewCount: 42,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_jbJ0esVCMeZLvPQsJutE-At8B84PK8C3jMK4WnzdzBHcivwIf8z-qp1pdlXnZVp99tT_l2dr6WHn1ugkcv3kyYyXl-LDNkxQg9zal1wsRrD9E44VDL8FssI2jiHNqktJvkMPtc9e4DtIRgGVzwR58goWBCadkwhZFatpPKMEDTHzJQlSQqTLyQ6bROjwWYbdGtFb56QimrYR17XYOL4JTBYoCVWqew4wFwi8kttdA44PYIwg5kX6P64yjMAYH_s2Z4F3vuyH-Yk",
    imageAlt: "Pro smartphone in titanium grey color",
    isHot: true,
  },
  {
    id: 2,
    category: "Laptops",
    name: 'ZenBook Ultra Air 13"',
    price: 1450.0,
    rating: 5,
    reviewCount: 89,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBAur5dWYMc_ddZxLNSRHEeZdHNMiIG8hftV3J6aFseYF7rY9jkx44izHyXTVbOgtvhBIiws4WVdn5KhbXZGGY5kA7PEOjwc0uVA_uTOCH8egTKMBj7kg-i41rXxjFghPfLirrx0EnyVBnhvxuhtRLv_DzUIkJO2AcbZZB4zr9XQKteggCSOE1Ul8Rje_wF9U6A_EABdQ3pQIpQIjnjxxJhOAE0ti3vo-qJ0lTOzjbIBdlNPgYRwhzquFKOmhGnJ59wA-90wUcFDeE",
    imageAlt: "Minimalist thin laptop with metallic finish",
  },
  {
    id: 3,
    category: "Audio",
    name: "SonicPure Noise Canceling Gen 2",
    price: 349.0,
    originalPrice: 399.0,
    rating: 4,
    reviewCount: 124,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCXPt-TKslYLyOae9uVdcLiIYyYT37f7J25VvOlY220bI-R8brjmVROrqmRUFDK-91y6rY3rbmJ0IEZHSdMQDlX07tIyQdh-skCE6ra_Dnt8-5obwtASlppDVAzurgbUEyP5d6guwHal8Uy5koeoSOSw4bslNxsnEr5_cm0XEt6ptsYz4J3e1EhNrY7oLlJfFWtz0mELiK7OmtDeySGaNhjU6KRq0Q2uHnWYN12xqdjGAH_nY968OtZ7WnQP5Wr2PtZpca2LMikC3A",
    imageAlt: "Professional studio headphones",
  },
  {
    id: 4,
    category: "Wearables",
    name: "FitActive Sport Pro 4",
    price: 199.0,
    rating: 5,
    reviewCount: 56,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqFRtTzOD2PBtCSTTnX4aXkWZmjfeFeZqG-jkTtoRgS77uH2eq-Lp3AjUDM-3Bar6zbzO71nh8mXFrsbvaFzI9Rm-CXicqXZSQYQ7omURTbq9byc-wBVrKMulEkzi4DqG-_Ey8VxEIwq29acwIvj6gfhK4lCE13I3Dk4KHQnC3f_qzvt9_TWf-MobdV2QfQu9wum5PYmsHLauptr4M03HdUlaDoi4wpm_ap8L-kMug8IUF4Wfe9F_Qn_rAqxQgaI3v-tMJsdTnguM",
    imageAlt: "Sporty fitness tracker smartwatch",
  },
];

const NewArrivals: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      scrollContainerRef.current.scrollTo({
        left:
          direction === "left"
            ? currentScroll - scrollAmount
            : currentScroll + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="px-2 sm:px-0">
      <div className="flex justify-between items-center mb-4 sm:mb-6 md:mb-8">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter">
          NEW ARRIVALS
        </h3>

        {/* Desktop Navigation Buttons */}
        <div className="hidden sm:flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-[#2bee6c] hover:border-[#2bee6c] transition-all"
            aria-label="Previous products"
          >
            <FiChevronLeft className="text-sm sm:text-base" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-[#2bee6c] hover:border-[#2bee6c] transition-all"
            aria-label="Next products"
          >
            <FiChevronRight className="text-sm sm:text-base" />
          </button>
        </div>
      </div>

      {/* Desktop Grid */}
      <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Mobile Horizontal Scroll */}
      <div
        ref={scrollContainerRef}
        className="sm:hidden flex overflow-x-auto gap-4 pb-4 no-scrollbar"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {products.map((product) => (
          <div key={product.id} className="shrink-0 w-70 snap-start">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
