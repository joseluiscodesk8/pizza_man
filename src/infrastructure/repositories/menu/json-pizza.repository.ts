import pizzasData from "@/data/pizza/pizzas.json";
import sizesData from "@/data/pizza/sizes.json";

import type { Pizza, Size } from "@/features/menu";

import type { PizzaRepository } from "./pizza.repository";

export class JsonPizzaRepository
  implements PizzaRepository
{
  async getPizzas(): Promise<Pizza[]> {
    return pizzasData;
  }

  async getSizes(): Promise<Size[]> {
    return sizesData;
  }
}