export interface AdminCategory {
  id: string;
  parentCategoryId: string | null;
  name: string;
  slug: string;
  requiresSize: boolean;
  requiresColor: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
