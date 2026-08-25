import type { Dessert } from "@/features/menu";

export interface DessertRepository {
  getDesserts(): Promise<Dessert[]>;
}
