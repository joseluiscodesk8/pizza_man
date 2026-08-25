import type { Dessert } from "@/features/menu";

import type { MenuRepository } from "@/infrastructure/repositories/menu/menu.repository";

export class DessertService {
  constructor(
    private readonly repository: MenuRepository
  ) {}

  async getDesserts(): Promise<Dessert[]> {
    return this.repository.getDesserts();
  }
}
