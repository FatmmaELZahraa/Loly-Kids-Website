export interface Category {
  id: string;
  name: string;
  slug: string;
  requiresSize: boolean;
  requiresColor: boolean;
  createdAt: string;
  children: Category[];
}