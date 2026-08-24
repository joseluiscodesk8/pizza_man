import type { Pasta, PastaType } from "@/features/menu";

export interface PastaRepository {
  getPastas(): Promise<Pasta[]>;
  getPastaTypes(): Promise<PastaType[]>;
}