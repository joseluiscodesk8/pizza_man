import type { CartItemData } from "@/features/cart";

export type PaymentMethod =
  | "cash"
  | "card"
  | "transfer";

export interface CustomerData {
  name: string;
  phone: string;
}

export interface DeliveryAddress {
  address: string;
  tower: string;
  apartment: string;
  references: string;
}

export interface CheckoutFormData {
  customer: CustomerData;
  deliveryAddress: DeliveryAddress;
  paymentMethod: PaymentMethod;
  observations: string;
}

export interface Order {
  id: string;

  customer: CustomerData;

  deliveryAddress: DeliveryAddress;

  paymentMethod: PaymentMethod;

  observations: string;

  items: CartItemData[];

  subtotal: number;

  total: number;

  createdAt: string;
}