import type { Pizza, Size } from "@/features/menu";

export interface PizzaRepository {
  getPizzas(): Promise<Pizza[]>;
  getSizes(): Promise<Size[]>;
}