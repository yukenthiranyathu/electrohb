// app/cart/CartClient.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FiChevronRight, FiTrash2, FiHeart } from "react-icons/fi";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";

interface CartItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  image: string;
  imageAlt: string;
  specs: Record<string, string>;
  inStock: boolean;
  maxQuantity?: number;
  selected: boolean;
}

interface CartClientProps {
  initialItems?: CartItem[];
}

const ProductClient: React.FC<CartClientProps> = ({ initialItems = [] }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "1",
      brand: "ASUS",
      name: "ROG Strix G16",
      price: 1299.00,
      quantity: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYiPwyKz0WZIj1bfLadV028lTvNJAgUAHN9wFPm_dQuGEgwCZHYgTOhiuPjSC0Qhu3ztov9MzwKlY38YeMt_JELUbQTXhuJljmEBRRQ2Xhv6bW0cdFhU1TAYw7b-Yx1Ph_JVBQ9_Cb8dVfb-kF48XWQpIpdClv-2iHKIE_3AdeWHXiojSBPktKs4nC-X9uphsL4imvVbqPzSZ0T4N56U1RQ2uCU8gaf1T7Fs4DOmj2O1ZOYB4-msaFSmhOduLjDWiHiy22KApttJk",
      imageAlt: "ASUS ROG Strix Gaming Laptop",
      specs: {
        processor: "RTX 4060",
        ram: "16GB",
        storage: "512GB SSD"
      },
      inStock: true,
      maxQuantity: 5,
      selected: true
    },
    {
      id: "2",
      brand: "Logitech",
      name: "G Pro X Superlight",
      price: 159.00,
      quantity: 2,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDS9Rznez2Pd3dIWgOyNWgQ9aq4L70Hfj_ieQd4aLILb6N0_UPgqiXMQbGMgjebAruLX72_NJBjoFzF4A9N0KKIIaBCkzdqpnuiq-GhepyKdfu586SC2aKx5pHYuw_HQD_7n1hW9rHDFGhBe2A22fY3tAq0ObPoIFex1znvGeTStpWjdNlh_QRvcI5H5y1TLX1ynwF4ZERTi3R6dAe4pEI9t1Q9XCbhuY0jCg93iF9fbM4nrDiTg4lhwCuAcKxQjfBswyI3usqcrgk",
      imageAlt: "Logitech G Pro Mouse",
      specs: {
        color: "White Edition",
        sensor: "HERO 25K"
      },
      inStock: true,
      maxQuantity: 10,
      selected: true
    },
    {
      id: "3",
      brand: "Apple",
      name: "Magic Keyboard",
      price: 99.00,
      quantity: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAiI2OCHtjrxb4B-zRhv2_TJNcmCgalh_otTTwaD5ESos1tYUP_VsvPYcSBLQFDt4cEFgWCBzSsgFPTe5C4dsfZ2p-WzWspFDCUjNDYJpPMjQ9Z6UOuzWwjPyhASEFnYf9w37YaofnJDt1NOOabaY3Iz5nQPLGyZZe3UH6GT01NfPdMu9rB7iMhJLvndJ9VxupF9Yv5DRJUi9lpe0VQELcfaKRxg6xmmdD34IqsuvyUKUJBlRFSoY1BiKojKf05z3CAY8zBB5WTb_0",
      imageAlt: "Apple Magic Keyboard",
      specs: {
        type: "Wireless",
        battery: "Rechargeable"
      },
      inStock: false,
      maxQuantity: 3,
      selected: false
    }
  ]);

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [selectAll, setSelectAll] = useState(true);

  // Calculate selected items totals
  const selectedItems = cartItems.filter(item => item.selected);
  const subtotal = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const estimatedTax = subtotal * 0.08;
  const total = subtotal + estimatedTax;
  
  // Check if checkout should be enabled
  const isCheckoutEnabled = selectedItems.length > 0;

  // Update select all state when items change
  useEffect(() => {
    const allSelected = cartItems.length > 0 && cartItems.every(item => item.selected);
    setSelectAll(allSelected);
  }, [cartItems]);

  const updateQuantity = (id: string, newQuantity: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const maxQty = item.maxQuantity || 99;
        const quantity = Math.max(1, Math.min(newQuantity, maxQty));
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const toggleItemSelection = (id: string) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const toggleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    setCartItems(prev => prev.map(item => ({ ...item, selected: newSelectAll })));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    setSelectAll(false);
  };

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === "ELECTRO20") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code");
      setPromoApplied(false);
    }
  };

  const formatPrice = (price: number) => {
    return `$${price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  };

  const selectedCount = selectedItems.length;
  const totalItems = cartItems.length;

  return (
    <>
      <main className="w-full max-w-[1920px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 py-4 sm:py-6">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm mb-4 sm:mb-6">
          <Link href="/" className="text-[#61896f] hover:underline">
            Home
          </Link>
          <FiChevronRight className="text-[#61896f] text-sm" />
          <span className="text-[#111813] font-semibold">Shopping Cart</span>
        </nav>

        {/* Header with Cart Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#111813]">
            Your Cart {totalItems > 0 && `(${totalItems} ${totalItems === 1 ? 'Item' : 'Items'})`}
          </h1>
          {totalItems > 0 && (
            <button
              onClick={clearCart}
              className="text-sm font-semibold text-[#61896f] hover:text-red-500 transition-colors flex items-center gap-1 self-start sm:self-auto"
            >
              <FiTrash2 className="text-lg" />
              Clear Cart
            </button>
          )}
        </div>

        {totalItems === 0 ? (
          /* Empty Cart State */
          <div className="bg-white rounded-xl border border-[#f0f4f2] p-8 sm:p-12 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 bg-[#f0f4f2] rounded-full flex items-center justify-center">
              <span className="text-3xl sm:text-4xl text-[#61896f]">🛒</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#111813] mb-2">Your cart is empty</h2>
            <p className="text-xs sm:text-sm text-[#61896f] mb-6">Looks like you haven't added anything to your cart yet</p>
            <Link
              href="/category/smartphones"
              className="inline-flex items-center gap-2 bg-[#2bee6c] hover:bg-[#2bee6c]/80 text-[#111813] font-bold px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base transition-colors"
            >
              <HiOutlineArrowLeft className="text-base sm:text-lg" />
              Continue Shopping
            </Link>
          </div>
        ) : (
          /* Cart with Items - Fixed Grid Layout */
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-6">
            {/* Left: Cart Items - Takes 2/3 on desktop */}
            <div className="w-full lg:w-2/3">
              {/* Select All Bar */}
              <div className="bg-white rounded-t-xl border border-[#f0f4f2] border-b-0 p-3 sm:p-4 flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 sm:w-5 sm:h-5 rounded border-[#dbe6df] text-[#2bee6c] focus:ring-[#2bee6c] focus:ring-offset-0"
                  />
                  <span className="text-xs sm:text-sm font-medium text-[#111813]">Select All</span>
                </label>
                <span className="text-xs sm:text-sm text-[#61896f]">
                  {selectedCount} of {totalItems} selected
                </span>
              </div>

              {/* Cart Items List */}
              <div className="bg-white rounded-b-xl border border-[#f0f4f2] overflow-hidden">
                {cartItems.map((item, index) => (
                  <div
                    key={item.id}
                    className={`p-3 sm:p-4 ${index < cartItems.length - 1 ? 'border-b border-[#f0f4f2]' : ''}`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                      {/* Checkbox */}
                      <div className="flex items-start">
                        <input
                          type="checkbox"
                          checked={item.selected}
                          onChange={() => toggleItemSelection(item.id)}
                          className="w-4 h-4 sm:w-5 sm:h-5 rounded border-[#dbe6df] text-[#2bee6c] focus:ring-[#2bee6c] focus:ring-offset-0 mt-1"
                        />
                      </div>

                      {/* Product Image */}
                      <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-white rounded-lg border border-[#f0f4f2] overflow-hidden p-2">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] sm:text-xs font-bold text-[#2bee6c] uppercase mb-0.5">
                              {item.brand}
                            </p>
                            <h3 className="text-sm sm:text-base font-bold text-[#111813] mb-1 break-words">
                              {item.name}
                            </h3>
                            
                            {/* Specs */}
                            <div className="flex flex-wrap gap-2 sm:gap-3 mb-2">
                              {Object.entries(item.specs).map(([key, value]) => (
                                <span
                                  key={key}
                                  className="text-[9px] sm:text-xs text-[#61896f]"
                                >
                                  {value}
                                </span>
                              ))}
                            </div>

                            {/* Stock Status */}
                            {item.inStock ? (
                              <p className="text-[10px] sm:text-xs text-[#2bee6c] flex items-center gap-1">
                                <span>✓</span> In Stock
                              </p>
                            ) : (
                              <p className="text-[10px] sm:text-xs text-red-500 flex items-center gap-1">
                                <span>⚠</span> Out of Stock
                              </p>
                            )}
                          </div>

                          {/* Price on mobile - shown next to title */}
                          <div className="sm:hidden">
                            <p className="text-sm font-bold text-[#111813]">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-[9px] text-[#61896f]">
                                {formatPrice(item.price)} each
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Actions Row */}
                        <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                          {/* Quantity Controls */}
                          <div className="flex items-center border border-[#f0f4f2] rounded-lg w-fit bg-white">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:text-[#2bee6c] transition-colors text-sm sm:text-base"
                              disabled={!item.inStock}
                            >
                              -
                            </button>
                            <span className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold border-x border-[#f0f4f2]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center hover:text-[#2bee6c] transition-colors text-sm sm:text-base"
                              disabled={!item.inStock || item.quantity >= (item.maxQuantity || 99)}
                            >
                              +
                            </button>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-2">
                            <button className="p-1.5 text-[#61896f] hover:text-red-500 transition-colors">
                              <FiHeart className="text-base sm:text-lg" />
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="p-1.5 text-[#61896f] hover:text-red-500 transition-colors"
                            >
                              <FiTrash2 className="text-base sm:text-lg" />
                            </button>
                          </div>

                          {/* Price on desktop */}
                          <div className="hidden sm:block text-right">
                            <p className="text-base font-bold text-[#111813]">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-xs text-[#61896f]">
                                {formatPrice(item.price)} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping Link */}
              <div className="mt-4">
                <Link
                  href="/category/smartphones"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#61896f] hover:text-[#2bee6c] transition-colors group"
                >
                  <HiOutlineArrowLeft className="text-sm sm:text-base transition-transform group-hover:-translate-x-1" />
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Right: Order Summary - Takes 1/3 on desktop */}
            <div className="w-full lg:w-1/3">
              <div className="bg-white rounded-xl border border-[#f0f4f2] p-4 sm:p-5 lg:p-6 sticky" style={{ top: 'calc(4rem + 20px)' }}>
                <h2 className="text-base sm:text-lg font-bold text-[#111813] mb-4 sm:mb-5">
                  Order Summary
                </h2>

                {/* Selected Items Info */}
                <div className="mb-4 pb-4 border-b border-[#f0f4f2]">
                  <p className="text-xs sm:text-sm text-[#61896f]">
                    Selected Items: <span className="font-bold text-[#111813]">{selectedCount}</span>
                  </p>
                </div>

                {/* Cost Breakdown */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-[#61896f]">Subtotal</span>
                    <span className="font-bold text-[#111813]">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-[#61896f]">Shipping</span>
                    <span className="text-[#2bee6c] font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-[#61896f]">Estimated Tax</span>
                    <span className="font-bold text-[#111813]">{formatPrice(estimatedTax)}</span>
                  </div>
                  <div className="border-t border-[#f0f4f2] pt-3 mt-3 flex justify-between">
                    <span className="text-sm sm:text-base font-bold text-[#111813]">Total</span>
                    <span className="text-lg sm:text-xl font-black text-[#111813]">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mb-4">
                  <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#61896f] mb-1.5">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="ELECTRO20"
                      className="flex-1 bg-white border border-[#f0f4f2] rounded-lg px-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-[#2bee6c] focus:border-transparent outline-none"
                    />
                    <button
                      onClick={applyPromoCode}
                      className="bg-[#2bee6c]/10 hover:bg-[#2bee6c]/20 text-[#2bee6c] font-bold px-3 py-2 rounded-lg text-xs sm:text-sm transition-colors border border-[#2bee6c]/30 whitespace-nowrap"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[10px] sm:text-xs text-red-500 mt-1">{promoError}</p>
                  )}
                  {promoApplied && (
                    <p className="text-[10px] sm:text-xs text-[#2bee6c] mt-1">Promo code applied!</p>
                  )}
                </div>

                {/* Checkout Button - Disabled when no items selected */}
                <button
                  disabled={!isCheckoutEnabled}
                  className={`w-full font-bold py-3 sm:py-4 rounded-lg transition-all flex items-center justify-center gap-2 text-sm sm:text-base ${
                    isCheckoutEnabled
                      ? 'bg-[#2bee6c] hover:bg-[#2bee6c]/80 text-[#111813]'
                      : 'bg-[#f0f4f2] text-[#61896f] cursor-not-allowed'
                  }`}
                >
                  Proceed to Checkout
                  {isCheckoutEnabled && (
                    <HiOutlineArrowRight className="text-base sm:text-lg group-hover:translate-x-1 transition-transform" />
                  )}
                </button>

                {/* Disabled Message */}
                {!isCheckoutEnabled && (
                  <p className="text-[10px] sm:text-xs text-[#61896f] text-center mt-2">
                    Select at least one item to checkout
                  </p>
                )}

                {/* Trust Badges */}
                <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#f0f4f2] grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[#2bee6c] text-xs sm:text-sm">✓</span>
                    <span className="text-[9px] sm:text-xs text-[#61896f]">Secure Checkout</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[#2bee6c] text-xs sm:text-sm">✓</span>
                    <span className="text-[9px] sm:text-xs text-[#61896f]">Free Delivery</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[#2bee6c] text-xs sm:text-sm">✓</span>
                    <span className="text-[9px] sm:text-xs text-[#61896f]">2-Year Warranty</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[#2bee6c] text-xs sm:text-sm">✓</span>
                    <span className="text-[9px] sm:text-xs text-[#61896f]">30-Day Returns</span>
                  </div>
                </div>

                {/* Help Section */}
                <div className="mt-4 p-3 sm:p-4 rounded-xl bg-[#f0f4f2] border border-[#f0f4f2]">
                  <p className="text-[10px] sm:text-xs text-[#61896f] text-center">
                    Need help?{' '}
                    <Link href="/support" className="text-[#2bee6c] font-bold hover:underline">
                      Contact Support
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recommended Products */}
        {totalItems > 0 && (
          <div className="mt-8 sm:mt-10 lg:mt-12">
            <h2 className="text-base sm:text-lg lg:text-xl font-bold text-[#111813] mb-3 sm:mb-4">
              You might also like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {/* Product 1 */}
              <Link href="/product/3" className="group bg-white rounded-lg border border-[#f0f4f2] overflow-hidden hover:shadow-lg transition-all">
                <div className="aspect-square p-3 sm:p-4">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3KG6LUIK2hkuwe3BcEIlDh-rH4hQBiEnKe_oKQ4T_sMEJ9IcJ1sGFummF87CpMtnC70W7h-7sThlvhddk5R8wcvt3cP77fUpnmocPu2P7YwScXZEnR6iYVNrXY0f4SeJJwu7vZbr-bzGW4Jg2PXS1-_TNnNN0KFiAp9G7dQ6pJ6uMaqTVYlvWerF-TQVvzgdejqvsVKojkS0E2RC2Swjt5m4GsMSu2DvHEbjj00j6UMhCq068q6UViFUvCPnboE3TOgIErPAIYMQ"
                    alt="Google Pixel 8 Pro"
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-2 sm:p-3 border-t border-[#f0f4f2]">
                  <p className="text-[8px] sm:text-[10px] font-bold text-[#2bee6c] uppercase">Google</p>
                  <h3 className="text-xs sm:text-sm font-bold text-[#111813] line-clamp-1">Pixel 8 Pro</h3>
                  <p className="text-xs sm:text-sm font-bold text-[#111813] mt-1">$849.00</p>
                </div>
              </Link>

              {/* Product 2 */}
              <Link href="/product/5" className="group bg-white rounded-lg border border-[#f0f4f2] overflow-hidden hover:shadow-lg transition-all">
                <div className="aspect-square p-3 sm:p-4">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC11gMP2pznhw7Mzpf4QoJ1VNhtBHiPMubNpNEp3rYrcFSeHsgaemMb1h5srJ-IuQniBn5QPILNu_Iup-VjW3hroruv8pbgV2_JbezDH2AV8eI75kEJmQTkM4LjeOzEjhsMBYB9mYkAfqf3ewOXV_PLiLpsAvzSIUFVWOby13dwc2S4fCQmrbsqL8Z1CXcOXswJpgiOa2DdVe10UY8HyXWTPkbMTynQq9snokVcGu2l4Rml_BVTzSF95sIN-pZTGM6TIxc2ZYTruCs"
                    alt="Xiaomi 14 Ultra"
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-2 sm:p-3 border-t border-[#f0f4f2]">
                  <p className="text-[8px] sm:text-[10px] font-bold text-[#2bee6c] uppercase">Xiaomi</p>
                  <h3 className="text-xs sm:text-sm font-bold text-[#111813] line-clamp-1">14 Ultra</h3>
                  <p className="text-xs sm:text-sm font-bold text-[#111813] mt-1">$999.00</p>
                </div>
              </Link>

              {/* Product 3 */}
              <Link href="/product/6" className="group bg-white rounded-lg border border-[#f0f4f2] overflow-hidden hover:shadow-lg transition-all">
                <div className="aspect-square p-3 sm:p-4">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuArkE6ixeJHOE4H6zx37ds9OLlvDQ9nfGCrUdq-EyTNdGIO3xlcPMyXEr9Klar2klaBYHQ6O8QJNgDNcBdUMHNs_j5V9SO04ZeEdvGijzZ64GeZYZjWta0HOACZaSPryX10pzM8Z-_Mw8XR-W7O9x-vb_1e7ysePYqiHj5mj1ptpJMhR97f8ucNVjIiaZ0txnamIqMrU_QCm5oS07X6Pq2Cu1dsaw242HGOd9HLIbN3o966HFCmqb1vbfvqQgvgn0G9Int5wW7mELw"
                    alt="Samsung Galaxy A54"
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-2 sm:p-3 border-t border-[#f0f4f2]">
                  <p className="text-[8px] sm:text-[10px] font-bold text-[#2bee6c] uppercase">Samsung</p>
                  <h3 className="text-xs sm:text-sm font-bold text-[#111813] line-clamp-1">Galaxy A54</h3>
                  <p className="text-xs sm:text-sm font-bold text-[#111813] mt-1">$449.00</p>
                </div>
              </Link>

              {/* Product 4 */}
              <Link href="/product/2" className="group bg-white rounded-lg border border-[#f0f4f2] overflow-hidden hover:shadow-lg transition-all">
                <div className="aspect-square p-3 sm:p-4">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEwxi75JrmRBcFbvDRy_QnU3GN2bGa05gAUBXByVsw726lRUb_UY3WP28tU6jMH2wCxYb_q9gp4qzJBqgo8qntFCtVzyRRBWTF3fVTKFsuXv7VrkfjnWmrLX4eXyqJmUvmiK2zZLg8pUFDctaod9Wut01t6Mfeh2n0Me8I1FgMJVGyk77Qa6ZBk_YFMPvBkGjnZsN5NwYLf0McM9duI0Kr3_7Pysx-3YwHowAieeLq2Dk9meQrD0aYGYoDIA2O79qIvlqfZyvAul4"
                    alt="Samsung Galaxy S24 Ultra"
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-2 sm:p-3 border-t border-[#f0f4f2]">
                  <p className="text-[8px] sm:text-[10px] font-bold text-[#2bee6c] uppercase">Samsung</p>
                  <h3 className="text-xs sm:text-sm font-bold text-[#111813] line-clamp-1">S24 Ultra</h3>
                  <p className="text-xs sm:text-sm font-bold text-[#111813] mt-1">$1,299.99</p>
                </div>
              </Link>
            </div>
          </div>
        )}
      </main>
    </>
  );
};

export default ProductClient;