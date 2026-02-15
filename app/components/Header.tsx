// components/Header.tsx (updated with proper navigation)
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingCart,
  FiChevronDown,
} from "react-icons/fi";
import { HiOutlineMenu, HiOutlineLightningBolt } from "react-icons/hi";
import {
  MdOutlineCategory,
  MdOutlineCable,
  MdOutlinePhoneAndroid,
  MdOutlineLaptopMac,
  MdOutlineHeadphones,
  MdOutlineWatch,
  MdOutlineSportsEsports,
} from "react-icons/md";
import { FaBolt, FaFire } from "react-icons/fa";
import AuthModal from "./AuthModal";

const categories = [
  { name: "Laptops", href: "/category/laptops", icon: MdOutlineLaptopMac },
  {
    name: "Smartphones",
    href: "/category/smartphones",
    icon: MdOutlinePhoneAndroid,
  },
  { name: "Audio & Video", href: "/category/audio", icon: MdOutlineHeadphones },
  { name: "Smartwatches", href: "/category/watches", icon: MdOutlineWatch },
  { name: "Gaming", href: "/category/gaming", icon: MdOutlineSportsEsports },
  { name: "Accessories", href: "/category/accessories", icon: MdOutlineCable },
];

const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<"login" | "register">(
    "register",
  );
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const openAuthModal = (view: "login" | "register") => {
    setAuthModalView(view);
    setIsAuthModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const isActiveCategory = (href: string) => {
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white border-b border-[#f0f4f2] px-4 md:px-6 lg:px-8 transition-all ${isScrolled ? "py-2" : "py-3"}`}
      >
        <div className="max-w-360 mx-auto">
          <div className="flex items-center justify-between">
            {/* Logo and Mobile Menu */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <FiX className="text-[#111813] text-2xl" />
                ) : (
                  <HiOutlineMenu className="text-[#111813] text-2xl" />
                )}
              </button>

              <Link href="/" className="flex items-center gap-2 group">
                <div className="text-[#2bee6c] group-hover:scale-110 transition-transform">
                  <FaBolt className="text-2xl sm:text-3xl" />
                </div>
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-[#111813]">
                  Electro<span className="text-[#2bee6c]">Hub</span>
                </h1>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className={`
                    flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors
                    ${
                      isActiveCategory(category.href)
                        ? "text-[#2bee6c] bg-[#2bee6c]/5"
                        : "text-[#111813] hover:text-[#2bee6c] hover:bg-gray-50"
                    }
                  `}
                >
                  <category.icon className="text-lg" />
                  {category.name}
                </Link>
              ))}
            </nav>

            {/* Search and Actions */}
            <div className="flex items-center gap-3">
              {/* Search Bar - Desktop */}
              <form onSubmit={handleSearch} className="hidden md:block">
                <div className="flex items-center bg-[#f0f4f2] rounded-lg overflow-hidden h-10">
                  <div className="pl-3">
                    <FiSearch className="text-[#61896f]" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-50 lg:w-60 border-none bg-transparent focus:ring-0 px-3 py-2 text-sm placeholder:text-[#61896f] outline-none"
                    placeholder="Search products..."
                  />
                </div>
              </form>

              <div className="flex items-center gap-2">
                <Link
                  href="/cart"
                  className="p-2 rounded-lg bg-[#f0f4f2] text-[#111813] hover:bg-[#2bee6c]/20 transition-colors relative"
                >
                  <FiShoppingCart className="text-lg" />
                  <span className="absolute -top-1 -right-1 bg-[#2bee6c] text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                    2
                  </span>
                </Link>
                <button
                  onClick={() => openAuthModal("login")}
                  className="p-2 rounded-lg bg-[#f0f4f2] text-[#111813] hover:bg-[#2bee6c]/20 transition-colors"
                >
                  <FiUser className="text-lg" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`
            lg:hidden fixed inset-x-0 top-14.25 bg-white border-b border-[#f0f4f2] shadow-lg transition-all duration-300 z-40
            ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}
          `}
          >
            <div className="p-4 space-y-1">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Link
                    key={category.name}
                    href={category.href}
                    className={`
                      flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                      ${
                        isActiveCategory(category.href)
                          ? "text-[#2bee6c] bg-[#2bee6c]/5"
                          : "text-[#111813] hover:bg-gray-50"
                      }
                    `}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <IconComponent className="text-lg" />
                    {category.name}
                  </Link>
                );
              })}

              {/* Mobile Search */}
              <form
                onSubmit={handleSearch}
                className="pt-3 mt-3 border-t border-[#f0f4f2]"
              >
                <div className="flex items-center bg-[#f0f4f2] rounded-lg overflow-hidden">
                  <div className="pl-3">
                    <FiSearch className="text-[#61896f]" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full border-none bg-transparent focus:ring-0 px-3 py-2.5 text-sm placeholder:text-[#61896f] outline-none"
                    placeholder="Search products..."
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialView={authModalView}
      />
    </>
  );
};

export default Header;
