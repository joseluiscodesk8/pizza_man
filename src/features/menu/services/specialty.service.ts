import type { Addition, Specialty } from "@/features/menu";

import type { MenuRepository } from "@/infrastructure/repositories/menu/menu.repository";

export class SpecialtyService {
  constructor(
    private readonly repository: MenuRepository
  ) {}

  async getSpecialties(): Promise<Specialty[]> {
    return this.repository.getSpecialties();
  }

  async getExtras(): Promise<Addition[]> {
    return this.repository.getExtras();
  }
}
