export interface AdminCategory {
  id: string;
  parentCategoryId: string | null;
  name: string;
  nameAr?: string | null;
  nameEn?: string | null;
  sourceLanguage?: 'ar' | 'en';
  slug: string;
  requiresSize: boolean;
  requiresColor: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryWriteRequest {
  sourceLanguage: 'ar' | 'en';
  name: string;
  slug: string;
  parentCategoryId: string | null;
  requiresSize: boolean;
  requiresColor: boolean;
  nameAr?: string | null;
  nameEn?: string | null;
}

export interface CreateCategoryRequest extends CategoryWriteRequest {}
export interface UpdateCategoryRequest extends CategoryWriteRequest {
  isActive: boolean;
}
