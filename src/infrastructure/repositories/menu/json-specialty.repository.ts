import specialtiesData from "@/data/specialties/specialties.json";
import extrasData from "@/data/specialties/extras.json";

import type { Addition, Specialty } from "@/features/menu";

import type { SpecialtyRepository } from "./specialty.repository";

export class JsonSpecialtyRepository
  implements SpecialtyRepository
{
  async getSpecialties(): Promise<Specialty[]> {
    return specialtiesData;
  }

  async getExtras(): Promise<Addition[]> {
    return extrasData;
  }
}
