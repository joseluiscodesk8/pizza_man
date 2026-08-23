import type {
  Ingredient,
  Pasta,
  PastaDetails,
  PastaType
} from "@/features/menu";

import type { MenuRepository } from "@/infrastructure/repositories/menu/menu.repository";

export class PastaService {
  constructor(private readonly repository: MenuRepository) {}

  async getPastas(): Promise<Pasta[]> {
    return this.repository.getPastas();
  }

  async getPastaTypes(): Promise<PastaType[]> {
    return this.repository.getPastaTypes();
  }

  async getPastaDetails(): Promise<PastaDetails[]> {
    const [
      pastas,
      ingredients,
      pastaTypes
    ] = await Promise.all([
      this.repository.getPastas(),
      this.repository.getIngredients(),
      this.repository.getPastaTypes()
    ]);

    return pastas
      .filter((pasta) => pasta.available)
      .map((pasta) => {
        const pastaIngredients = pasta.ingredientIds
          .map((ingredientId) =>
            ingredients.find(
              (ingredient) => ingredient.id === ingredientId
            )
          )
          .filter(
            (ingredient): ingredient is Ingredient =>
              ingredient !== undefined
          );

        const pastaPastaTypes = pasta.pastaTypeIds
          .map((pastaTypeId) =>
            pastaTypes.find(
              (pastaType) => pastaType.id === pastaTypeId
            )
          )
          .filter(
            (pastaType): pastaType is PastaType =>
              pastaType !== undefined
          );

        return {
          ...pasta,
          ingredients: pastaIngredients,
          pastaTypes: pastaPastaTypes
        };
      });
  }
}