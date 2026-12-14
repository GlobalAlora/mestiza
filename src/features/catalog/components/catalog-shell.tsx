'use client';

import { useRouter } from 'next/navigation';
import type { Route } from 'next';
import { ProductCard } from './product-card';
import { Pagination } from './pagination';
import type { ProductCard as ProductCardType } from '../types';

const PASESHOW_URL = 'https://paseshow.com.ar/eventos/soy-mestiza-carlos-paz-2027' as const;

type Props = {
  products: ProductCardType[];
  vinosCount: number;
  currentPage: number;
  totalPages: number;
};

export function CatalogShell({ products, vinosCount, currentPage, totalPages }: Props) {
  const router = useRouter();

  return (
    <>
      {/* Tabs: Obra (externo) + Vino */}
      <nav className="mb-12 flex flex-wrap gap-1.5" aria-label="Categorías">
        <a
          href={PASESHOW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="border-border text-ink hover:border-primary hover:text-primary flex items-center gap-2 border bg-transparent px-4 py-2 text-xs font-medium transition-colors"
        >
          Obra
          <span className="text-muted text-[10px]">↗</span>
        </a>

        <button
          type="button"
          onClick={() => router.replace('/tienda' as Route, { scroll: false })}
          className="border-primary bg-primary text-surface group flex items-center gap-2 border px-4 py-2 text-xs font-medium transition-all duration-200"
        >
          Vino
          <span className="bg-surface/20 text-surface inline-flex h-4 min-w-4 items-center justify-center px-1 text-[10px] font-medium tabular-nums">
            {vinosCount}
          </span>
        </button>
      </nav>

      {/* Grid de vinos */}
      {products.length === 0 ? (
        <p className="text-muted py-24 text-center text-sm">
          No hay productos disponibles en esta categoría.
        </p>
      ) : (
        <div
          key={`vinos-${currentPage}`}
          className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {products.map((product, i) => (
            <div
              key={product.id}
              className="catalog-card-enter"
              style={{ '--card-delay': `${Math.min(i, 8) * 30}ms` } as React.CSSProperties}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} />}
    </>
  );
}
