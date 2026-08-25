import type { Addition } from "@/features/menu";

import type { Specialty } from "@/features/menu";

export interface SpecialtyRepository {
  getSpecialties(): Promise<Specialty[]>;
  getExtras(): Promise<Addition[]>;
}
