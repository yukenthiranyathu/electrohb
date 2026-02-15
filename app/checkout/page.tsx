// app/checkout/page.tsx
import React from 'react';
import CheckoutClient from './CheckoutClient';

export const metadata = {
  title: 'Checkout | ElectroHub',
  description: 'Complete your purchase securely',
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}