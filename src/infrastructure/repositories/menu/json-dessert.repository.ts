import dessertsData from "@/data/desserts/desserts.json";

import type { Dessert } from "@/features/menu";

import type { DessertRepository } from "./dessert.repository";

export class JsonDessertRepository
  implements DessertRepository
{
  async getDesserts(): Promise<Dessert[]> {
    return dessertsData;
  }
}
