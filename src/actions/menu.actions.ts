"use server";

import { categoryRepository } from "@/data/repositories/category.repository";

export async function getMenuData() {
  return categoryRepository.findAll();
}
