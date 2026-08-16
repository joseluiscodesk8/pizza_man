import { Menu } from "@/features/menu";
import { createMenuService } from "@/features/menu";

export default async function MenuPage() {
  const menuService = createMenuService();

  const [
    pizzas,
    drinks,
    promotions,
    additions
  ] = await Promise.all([
    menuService.getPizzaDetails(),
    menuService.getDrinks(),
    menuService.getPromotions(),
    menuService.getAdditions()
  ]);

  return (
    <Menu
      pizzas={pizzas}
      drinks={drinks}
      promotions={promotions}
      additions={additions}
    />
  );
}