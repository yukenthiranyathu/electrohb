// app/checkout/CheckoutClient.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiChevronRight, FiLock, FiShield, FiCreditCard } from "react-icons/fi";
import { HiOutlineArrowRight } from "react-icons/hi";
import {
  MdOutlineVerified,
  MdOutlineSecurity,
  MdOutlinePayments,
} from "react-icons/md";

interface CartItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  image: string;
  imageAlt: string;
  specs: Record<string, string>;
}

interface CheckoutClientProps {
  initialItems?: CartItem[];
}

const CheckoutClient: React.FC<CheckoutClientProps> = ({ initialItems = [] }) => {
  const [paymentMethod, setPaymentMethod] = useState<"card" | "wallet">("card");
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountError, setDiscountError] = useState("");

  // Mock cart items
  const cartItems: CartItem[] = [
    {
      id: "1",
      brand: "ASUS",
      name: "Titan X Pro Laptop",
      price: 1499.00,
      quantity: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNfc8eEPIRr1UOPzeXa23tekGi2xgVNXU9bqa5tQN4EQGHBgTaJ24u48VXWQG-JxEUGfktHrbyMZP2z5XsNW7JJTOgKefichEtfN-jUR6HQKvZrhfRp4-omjGk5P5sfrQvyxxX0_8D1t2cSmvdZ7XYzYr_Y39-PiTzD2LG9boUrzNaNPjqrwKpvhy_QdcbzfAni0wQtLvgexAaa__Hp2M2ZZ2TV5MKUnu4LDvMgO2qKpBlrbLGv-zzmSQn_jYxF5M954BQUGb6HTY",
      imageAlt: "Modern silver gaming laptop",
      specs: {
        color: "Space Gray",
        storage: "1TB SSD"
      }
    },
    {
      id: "2",
      brand: "Logitech",
      name: "Apex Swift Mouse",
      price: 89.00,
      quantity: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcIa4t0NWE9cZpAr0fKbUPBn0hyiFOEVzg2qBZlRCD9xY-UaqevGjR9ccOs6C1BudHPDdY5k4Fu7KS3S55vPq_SbB_pMUDoJFG5OxdPybAaibeNIdwyqZ-cueT8gaU4lA1ueD1rxtCH0rfC1zztSPlNJ9-XqEFMNT2hqfUd9di4Ff522Erzb6VjM4MnZmxHcVVK2bHAl978KzTjabPFu3ptPvKsksvNftEPKW0klo2jSiPeeGUnnTi3jacCJ3ATdsuicHFIz6KApk",
      imageAlt: "Ergonomic wireless gaming mouse",
      specs: {
        type: "RGB Wireless"
      }
    },
    {
      id: "3",
      brand: "Sony",
      name: "SonicWave HD 500",
      price: 249.00,
      quantity: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB578N79_aACsgNKJuFX6yYmoR0A8kR7yazYsykaK6yjZaspBfnL9y9DOcgVj_MYKAVB-Afbk5bHRXxHJfjbptfj47L79PN5S98E1evS0s0R95k80xgNvMSC9JihB1TngtuksTe6PLbKTIldfuwlng1HkNMkt39fVII21bGPNW250tfQYr6Q_NjiWe37eywXVo-__Pdz74luaQNJoAlmjoK5528jrL_ExL0UHuzDw2epvq5PISbhSyqF3HyM-in0NOus9BwQ30RJn4",
      imageAlt: "Premium noise cancelling headphones",
      specs: {
        color: "Matte Black"
      }
    }
  ];

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 0; // Free shipping
  const estimatedTax = subtotal * 0.08; // 8% tax
  const total = subtotal + estimatedTax + shipping;

  const formatPrice = (price: number) => {
    return `$${price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  };

  const applyDiscountCode = () => {
    if (discountCode.toUpperCase() === "ELECTRO10") {
      setDiscountApplied(true);
      setDiscountError("");
    } else {
      setDiscountError("Invalid discount code");
      setDiscountApplied(false);
    }
  };

  return (
    <>
      <main className="w-full max-w-[1920px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 py-4 sm:py-6">
        {/* Breadcrumbs */}
        <div className="mb-6 sm:mb-8">
          <nav className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-[#61896f] mb-2">
            <Link href="/" className="hover:text-[#2bee6c] transition-colors">
              Home
            </Link>
            <span className="text-[#dbe6df]">/</span>
            <Link href="/cart" className="hover:text-[#2bee6c] transition-colors">
              Cart
            </Link>
            <span className="text-[#dbe6df]">/</span>
            <span className="text-[#111813] font-semibold">Checkout</span>
          </nav>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#111813] tracking-tight">
              Checkout
            </h1>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#61896f]">
              <FiLock className="text-[#2bee6c] text-sm sm:text-base" />
              <span>Secure encrypted checkout</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 xl:gap-12">
          {/* Left Column - Forms */}
          <div className="w-full lg:w-7/12 space-y-6 sm:space-y-8">
            {/* Section 1: Shipping Information */}
            <section className="bg-white rounded-xl border border-[#dbe6df] p-4 sm:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-[#2bee6c]/20 flex items-center justify-center text-sm font-bold text-[#111813]">
                  1
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111813]">
                  Shipping Address
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="col-span-1">
                  <label className="block text-xs sm:text-sm font-semibold text-[#111813] mb-1.5 sm:mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="John"
                    className="w-full rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs sm:text-sm font-semibold text-[#111813] mb-1.5 sm:mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Doe"
                    className="w-full rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs sm:text-sm font-semibold text-[#111813] mb-1.5 sm:mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    placeholder="123 Tech Lane, Silicon Valley"
                    className="w-full rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs sm:text-sm font-semibold text-[#111813] mb-1.5 sm:mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="Palo Alto"
                    className="w-full rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all"
                  />
                </div>
                <div className="col-span-1">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#111813] mb-1.5 sm:mb-2">
                        State
                      </label>
                      <input
                        type="text"
                        placeholder="CA"
                        className="w-full rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#111813] mb-1.5 sm:mb-2">
                        ZIP
                      </label>
                      <input
                        type="text"
                        placeholder="94301"
                        className="w-full rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Payment Method */}
            <section className="bg-white rounded-xl border border-[#dbe6df] p-4 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#2bee6c]/20 flex items-center justify-center text-sm font-bold text-[#111813]">
                    2
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#111813]">
                    Payment Method
                  </h2>
                </div>
                <div className="flex gap-2 text-[#61896f]">
                  <FiCreditCard className="text-xl" />
                  <span className="material-symbols-outlined text-xl">account_balance_wallet</span>
                </div>
              </div>

              {/* Payment Toggles */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 p-3 sm:p-4 transition-all ${
                    paymentMethod === "card"
                      ? "border-[#2bee6c] bg-[#2bee6c]/5"
                      : "border-transparent bg-[#f6f8f6] hover:border-[#dbe6df]"
                  }`}
                >
                  <span className={`text-2xl sm:text-3xl ${paymentMethod === "card" ? "text-[#2bee6c]" : "text-[#61896f]"}`}>
                    💳
                  </span>
                  <span className="text-xs sm:text-sm font-bold">Credit Card</span>
                </button>
                <button
                  onClick={() => setPaymentMethod("wallet")}
                  className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 p-3 sm:p-4 transition-all ${
                    paymentMethod === "wallet"
                      ? "border-[#2bee6c] bg-[#2bee6c]/5"
                      : "border-transparent bg-[#f6f8f6] hover:border-[#dbe6df]"
                  }`}
                >
                  <span className={`text-2xl sm:text-3xl ${paymentMethod === "wallet" ? "text-[#2bee6c]" : "text-[#61896f]"}`}>
                    📱
                  </span>
                  <span className="text-xs sm:text-sm font-bold">Digital Wallet</span>
                </button>
              </div>

              {/* Card Details - Show only if card is selected */}
              {paymentMethod === "card" && (
                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-[#111813] mb-1.5 sm:mb-2">
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        className="w-full rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all pr-10"
                      />
                      <FiLock className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-[#61896f] text-sm sm:text-base" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#111813] mb-1.5 sm:mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        placeholder="MM / YY"
                        className="w-full rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-[#111813] mb-1.5 sm:mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2.5 sm:py-3 text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Digital Wallet - Show only if wallet is selected */}
              {paymentMethod === "wallet" && (
                <div className="text-center py-6 sm:py-8 bg-[#f6f8f6] rounded-lg">
                  <span className="text-4xl sm:text-5xl mb-3 block">📱</span>
                  <p className="text-sm sm:text-base text-[#61896f] mb-4">
                    You'll be redirected to complete your payment
                  </p>
                  <button className="bg-[#111813] text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-[#102216] transition-colors">
                    Continue with Digital Wallet
                  </button>
                </div>
              )}
            </section>

            {/* Security Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-[#61896f]">
              <div className="flex items-center gap-1">
                <MdOutlineVerified className="text-[#2bee6c] text-sm" />
                <span>PCI-DSS Compliant</span>
              </div>
              <div className="flex items-center gap-1">
                <MdOutlineSecurity className="text-[#2bee6c] text-sm" />
                <span>256-bit AES Encryption</span>
              </div>
              <div className="flex items-center gap-1">
                <FiShield className="text-[#2bee6c] text-sm" />
                <span>Norton Secured</span>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="w-full lg:w-5/12">
            <div className="sticky top-24 space-y-4 sm:space-y-6">
              {/* Order Summary Card */}
              <div className="bg-white rounded-xl border border-[#dbe6df] p-4 sm:p-6 shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-[#111813] mb-4 sm:mb-6">
                  Order Summary
                </h3>

                {/* Item List */}
                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 sm:gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 bg-[#f6f8f6] rounded-lg border border-[#dbe6df] overflow-hidden p-1.5">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-[#111813]">
                              {item.name}
                            </h4>
                            <p className="text-[9px] sm:text-xs text-[#61896f] mt-0.5">
                              {Object.values(item.specs).join(" | ")}
                            </p>
                          </div>
                          <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="border-t border-[#dbe6df] pt-4 sm:pt-6 space-y-2 sm:space-y-3">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-[#61896f]">Subtotal</span>
                    <span className="font-medium text-[#111813]">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-[#61896f]">Shipping</span>
                    <span className="font-medium text-[#2bee6c]">Free</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-[#61896f]">Estimated Tax</span>
                    <span className="font-medium text-[#111813]">{formatPrice(estimatedTax)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#dbe6df] pt-3 sm:pt-4 mt-3 text-base sm:text-lg font-black">
                    <span>Total</span>
                    <span className="text-[#111813]">{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Place Order Button */}
                <button className="w-full mt-6 bg-[#2bee6c] hover:bg-[#2bee6c]/80 text-[#102216] font-black py-3 sm:py-4 rounded-xl shadow-lg shadow-[#2bee6c]/20 transition-all flex items-center justify-center gap-2 text-sm sm:text-base">
                  Place Your Order
                  <HiOutlineArrowRight className="text-base sm:text-lg" />
                </button>

                {/* Terms */}
                <p className="mt-4 text-center text-[9px] sm:text-xs text-[#61896f]">
                  By clicking "Place Your Order", you agree to our{' '}
                  <Link href="/terms" className="underline hover:text-[#2bee6c]">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="underline hover:text-[#2bee6c]">
                    Privacy Policy
                  </Link>
                </p>
              </div>

              {/* Discount Code */}
              <div className="bg-white rounded-xl border border-[#dbe6df] p-4 shadow-sm">
                <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#61896f] mb-2">
                  Discount Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    placeholder="ELECTRO10"
                    className="flex-1 rounded-lg border border-[#dbe6df] bg-[#f6f8f6] px-3 sm:px-4 py-2 text-xs sm:text-sm focus:border-[#2bee6c] focus:ring-[#2bee6c] outline-none transition-all"
                  />
                  <button
                    onClick={applyDiscountCode}
                    className="rounded-lg bg-[#111813] px-4 sm:px-6 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#102216] transition-colors whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>
                {discountError && (
                  <p className="text-[10px] sm:text-xs text-red-500 mt-1">{discountError}</p>
                )}
                {discountApplied && (
                  <p className="text-[10px] sm:text-xs text-[#2bee6c] mt-1">Discount applied successfully!</p>
                )}
              </div>

              {/* Payment Icons */}
              <div className="flex justify-center gap-4 grayscale opacity-50">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuATmhGJ-JrrzV43kHWqeTxs3548CiZCPNkXplDyt3M3vkzlvCBrthBEBPQ09NUbYgMEFO_TTepLVuSHn_PJ4pHWn83mnAz6RviRVZP733Hk0lN9DTe6yl_1ykwaZPqJKUB1pEpn9t2WFTuk5axN0a-uLp8u1I0iQb-UfdaUyPPxX4Vzl1Wp68msUsr3H8AVAnjHNwbmJqs4iQuxzFm23vNW1NYwDRYTYOKkhJ2C91WzymaVPm4TOcY7fpEbyQSQHj66-0lhq5oEhCA"
                  alt="Visa"
                  className="h-6 sm:h-8"
                />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqrfLxKOPp-eOLJ_1AJk6AgwEN1ev227oMzLQOhK8mnEAF3cW3Gmz7uWIs09HoDS1uAyzI-c9qY1cvgEeDcNiDSYeMrcMNpUiP4yu9-Rrm1KTbigBbXNwdJYebfhgk0IdVgS6WxBDFAk3E9Fb_TEyb4_jKpc2kdZeNrrnQ1Ci-0-TgdZTQofQtwLdA5FsMCLq_gYhLHJQ69ppuvjv0wssB-54svE-m77ZgckCz8FVlOjVGTEwZjEC753hzpVmgmCIUllOv1CV8pe0"
                  alt="Mastercard"
                  className="h-6 sm:h-8"
                />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDybK2jCaQt6Gfp3vLqf9lNML3eHHxVtXOfbzc0wkgPJbBpbtfmMdgfWLyIfGjVwkQFhlrNsMZFPrvJsyw68AKmvDD6wOAHJ8xkZCaLYnlUjWQDNpcGUy9Qy5nM1Ax3BwXqtyEFRnSOCnOyd5ghW0Jev3L3ehqXz0xLjFQ6y_Ui0t_41LSKW2EwaHNJY1wgHzSXrX8FD1cnar91mg0yzneSXCPZQ8eAYNJWa9smERUtfwFaCJmhPyqjvit8azVFsgpa6yxn-nerJV4"
                  alt="American Express"
                  className="h-6 sm:h-8"
                />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuARzGK7E7JWngEgDHCF_OGqiSXsBfj7kovzH-BmFxt0FSwwIdhuFIjIOipPEbzHnfzandThhZ37R9b3LkDnRYYKYyG_RhgEdGwJxDr4D4G6fHsNTmgEdLER2oKEa5rT4gKzlEtOVwzNjyLQRDxImJW6ymrqqborHQFe-SxKQ8SEWTp6NDccldKM4XXTXN_qwQGfBO6XYi6GxpYt7gugBq04O89AXDNlAAmdl9emOM35YFvyxDbAt-fiOrxlBKQWwxQz32LUGeNSqT4"
                  alt="Apple Pay"
                  className="h-6 sm:h-8"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default CheckoutClient;