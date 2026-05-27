export interface CategoryDto {
  categoryID: number;
  categoryName: string;
  parentCategoryID: number | null;
}

export interface CategoryTreeNode {
  categoryID: number;
  categoryName: string;
  children: CategoryTreeNode[];
}