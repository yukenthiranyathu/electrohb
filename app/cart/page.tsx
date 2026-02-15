// app/cart/page.tsx
import React from 'react';
import CartClient from './CartClient';

export const metadata = {
  title: 'Shopping Cart | ElectroHub',
  description: 'View and manage your shopping cart',
};

export default function CartPage() {
  return <CartClient />;
}