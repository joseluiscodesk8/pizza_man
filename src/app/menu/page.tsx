import { Menu } from "@/features/menu";
import { createMenuService } from "@/features/menu";

export default async function MenuPage() {
  const menuService = createMenuService();

  const [
    pizzas,
    pastas,
    drinks,
    promotions,
    additions,
    categories,
    menuTypes
  ] = await Promise.all([
    menuService.getPizzaDetails(),
    menuService.getPastaDetails(),
    menuService.getDrinks(),
    menuService.getPromotions(),
    menuService.getAdditions(),
    menuService.getCategories(),
    menuService.getMenuTypes()
  ]);

  return (
    <Menu
      pizzas={pizzas}
      pastas={pastas}
      drinks={drinks}
      promotions={promotions}
      additions={additions}
      categories={categories}
      menuTypes={menuTypes}
    />
  );
}