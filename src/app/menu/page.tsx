import { Menu, createMenuService } from "@/features/menu";

export default async function MenuPage() {
  const menuService = createMenuService();

  const menuPageData =
    await menuService.getMenuPageData();

  return <Menu {...menuPageData} />;
}
