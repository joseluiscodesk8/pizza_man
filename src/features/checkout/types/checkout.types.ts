import type { CartItemData } from "@/features/cart";

export type PaymentMethod =
  | "cash"
  | "transfer";

export type StreetType =
  | "Calle"
  | "Carrera"
  | "Diagonal"
  | "Transversal";

export type StreetLetter =
  | ""
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "I"
  | "J"
  | "K"
  | "AA"
  | "BB";

export interface CustomerData {
  name: string;
  phone: string;
}

export interface DeliveryAddress {
  streetType: StreetType;

  streetNumber: number;

  streetLetter: StreetLetter;

  isSouth: boolean;

  numberAfterHash: number;

  numberAfterHashLetter: StreetLetter;

  finalNumber: number;

  buildingName: string;

  tower: string;

  apartment: string;

  references: string;
}

export type DeliveryMode =
  | "restaurante"
  | "domicilio";

export interface CheckoutFormData {
  customer: CustomerData;

  deliveryAddress?: DeliveryAddress;

  paymentMethod: PaymentMethod;

  observations: string;
}

export interface Order {
  id: string;

  customer?: CustomerData;

  deliveryAddress?: DeliveryAddress;

  paymentMethod: PaymentMethod;

  observations: string;

  items: CartItemData[];

  subtotal: number;

  total: number;

  createdAt: string;
}