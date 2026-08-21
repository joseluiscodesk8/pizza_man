import { Menu } from "@/features/menu";
import { createMenuService } from "@/features/menu";

export default async function MenuPage() {
  const menuService = createMenuService();

  const [
    pizzas,
    drinks,
    promotions,
    additions,
    categories,
    menuTypes
  ] = await Promise.all([
    menuService.getPizzaDetails(),
    menuService.getDrinks(),
    menuService.getPromotions(),
    menuService.getAdditions(),
    menuService.getCategories(),
    menuService.getMenuTypes()
  ]);

  return (
    <Menu
      pizzas={pizzas}
      drinks={drinks}
      promotions={promotions}
      additions={additions}
      categories={categories}
      menuTypes={menuTypes}
    />
  );
}