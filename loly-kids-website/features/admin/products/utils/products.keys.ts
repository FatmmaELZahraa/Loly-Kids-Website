// products.keys.ts
export const adminProductKeys = {
  all: ['admin', 'products'] as const,
  list: (page: number) => ['admin', 'products', page] as const,
};