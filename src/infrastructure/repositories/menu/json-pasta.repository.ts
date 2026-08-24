import pastasData from "@/data/pasta/pastas.json";
import pastaTypesData from "@/data/pasta/pastaTypes.json";

import type { Pasta, PastaType } from "@/features/menu";

import type { PastaRepository } from "./pasta.repository";

export class JsonPastaRepository
  implements PastaRepository
{
  async getPastas(): Promise<Pasta[]> {
    return pastasData;
  }

  async getPastaTypes(): Promise<PastaType[]> {
    return pastaTypesData;
  }
}