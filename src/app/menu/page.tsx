import { getMenuData } from "@/actions/menu.actions";
import { MenuClient } from "./menu-client";

export default async function MenuPage() {
  const categories = await getMenuData();
  return <MenuClient categories={categories} />;
}
