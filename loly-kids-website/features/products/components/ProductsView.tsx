// features/products/components/ProductsView.tsx
'use client';
import { useProductFilters } from '../hooks/useProductFilters';
import type {  ProductsResponse, productsView } from '../products.types';
import AgeFilter from './AgeFilter';
import CategoryFilter from './CategoryFilter';
import Pagination from './Pagination';
import PriceFilter from './PriceFilter';
import ProductGrid from './ProductGrid';
import SortFilter from './SortFilter';


export default function ProductsView({ products, categories, ageRanges, filters,highestPrice }: productsView) {
  const { setFilter,setFilters } = useProductFilters();

  return (
    <main className="max-w-7xl mx-auto w-full px-4 md:px-6 py-10 flex flex-col lg:flex-row gap-8" dir="ltr">
      <aside className="w-full lg:w-64 shrink-0">
        <div className="sticky top-28 space-y-8 text-left">
          <PriceFilter
          key={`${filters.minPrice}-${filters.maxPrice}-${highestPrice}`}
          highestPrice={highestPrice}
          min={filters.minPrice}
          max={filters.maxPrice}
          onChange={(min, max) =>
            setFilters({ minPrice: min?.toString(), maxPrice: max?.toString() })
          }
        />
          <CategoryFilter
            data={categories}
            value={filters.categoryId}
            onChange={(id) => setFilter('categoryId', id)}
          />
          <SortFilter
          sort={filters.sort}
          inStockOnly={filters.inStockOnly}
          onSortChange={(sort) => setFilter('sort', sort)}
          onStockChange={(only) => setFilter('inStockOnly', only ? 'true' : undefined)}
        />
        </div>
      </aside>

      <div className="flex-1">
        <AgeFilter
          data={ageRanges}
          value={filters.ageRangeId}
          onChange={(id) => setFilter('ageRangeId', id)}
        />
        <ProductGrid products={products.items} />
        <Pagination
          page={products.page}
          totalPages={Math.ceil(products.totalCount / products.pageSize)}
          onChange={(page) => setFilter('page', String(page))}
        />
      </div>
    </main>
  );
}