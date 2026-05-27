import type { CategoryDto, CategoryTreeNode } from "../../../types/category.types";

export function buildTree(categories: CategoryDto[]): CategoryTreeNode[] {
  const map = new Map<number, CategoryTreeNode>();
  const roots: CategoryTreeNode[] = [];

  categories.forEach((c) => {
    map.set(c.categoryID, {
      categoryID: c.categoryID,
      categoryName: c.categoryName,
      children: [],
    });
  });

  categories.forEach((c) => {
    if (c.parentCategoryID === null) {
      roots.push(map.get(c.categoryID)!);
    } else {
      const parent = map.get(c.parentCategoryID);
      if (parent) parent.children.push(map.get(c.categoryID)!);
    }
  });

  return roots;
}