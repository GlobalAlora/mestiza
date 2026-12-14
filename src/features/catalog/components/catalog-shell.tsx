'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Route } from 'next';
import { ProductCard } from './product-card';
import { Pagination } from './pagination';
import type { ProductCard as ProductCardType } from '../types';
import { formatPrice } from '@/lib/utils';
import { getMinPrice, isInStock } from '../utils/product-helpers';

const PASESHOW_URL = 'https://paseshow.com.ar/eventos/soy-mestiza-carlos-paz-2027' as const;

type ActiveTab = 'vinos' | 'otros';

type Props = {
  products: ProductCardType[];
  activeTab: ActiveTab;
  vinosCount: number;
  otrosCount: number;
  currentPage: number;
  totalPages: number;
};

export function CatalogShell({
  products,
  activeTab,
  vinosCount,
  otrosCount,
  currentPage,
  totalPages,
}: Props) {
  const router = useRouter();

  return (
    <>
      {/* Tabs */}
      <nav className="mb-12 flex flex-wrap gap-1.5" aria-label="Categorías">
        {/* Obra → link externo */}
        <a
          href={PASESHOW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="border-border text-ink hover:border-primary hover:text-primary flex items-center gap-2 border bg-transparent px-4 py-2 text-xs font-medium transition-colors"
        >
          Obra
          <span className="text-muted text-[10px]">↗</span>
        </a>

        {/* Vino */}
        <button
          type="button"
          onClick={() => router.replace('/tienda?categoria=vinos' as Route, { scroll: false })}
          aria-pressed={activeTab === 'vinos'}
          className={`group flex items-center gap-2 border px-4 py-2 text-xs font-medium transition-all duration-200 ${
            activeTab === 'vinos'
              ? 'border-primary bg-primary text-surface'
              : 'border-border text-ink hover:border-primary hover:text-primary bg-transparent'
          }`}
        >
          Vino
          <span
            className={`inline-flex h-4 min-w-4 items-center justify-center px-1 text-[10px] font-medium tabular-nums transition-colors ${
              activeTab === 'vinos'
                ? 'bg-surface/20 text-surface'
                : 'bg-primary/5 text-muted group-hover:bg-primary/10 group-hover:text-primary'
            }`}
          >
            {vinosCount}
          </span>
        </button>

        {/* Otros */}
        {otrosCount > 0 && (
          <button
            type="button"
            onClick={() => router.replace('/tienda?categoria=otros' as Route, { scroll: false })}
            aria-pressed={activeTab === 'otros'}
            className={`group flex items-center gap-2 border px-4 py-2 text-xs font-medium transition-all duration-200 ${
              activeTab === 'otros'
                ? 'border-primary bg-primary text-surface'
                : 'border-border text-ink hover:border-primary hover:text-primary bg-transparent'
            }`}
          >
            Otros
            <span
              className={`inline-flex h-4 min-w-4 items-center justify-center px-1 text-[10px] font-medium tabular-nums transition-colors ${
                activeTab === 'otros'
                  ? 'bg-surface/20 text-surface'
                  : 'bg-primary/5 text-muted group-hover:bg-primary/10 group-hover:text-primary'
              }`}
            >
              {otrosCount}
            </span>
          </button>
        )}
      </nav>

      {/* Grid de vinos o lista de otros */}
      {products.length === 0 ? (
        <p className="text-muted py-24 text-center text-sm">
          No hay productos disponibles en esta categoría.
        </p>
      ) : activeTab === 'otros' ? (
        <div className="border-border divide-border divide-y border-t">
          {products.map((product) => (
            <ProductRow key={product.id} product={product} />
          ))}
        </div>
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

      {totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} categorySlug={activeTab} />
      )}
    </>
  );
}

function ProductRow({ product }: { product: ProductCardType }) {
  const minPrice = getMinPrice(product.product_variants);
  const inStock = isInStock(product.product_variants);
  const multipleVariants = product.product_variants.length > 1;

  return (
    <article className="flex items-center justify-between gap-4 py-4">
      <div>
        <Link href={`/producto/${product.slug}`} className="group">
          <h2 className="text-ink group-hover:text-primary font-serif text-base leading-snug transition-colors">
            {product.name}
          </h2>
        </Link>
        {minPrice > 0 && (
          <p className="text-muted mt-0.5 text-sm">
            {multipleVariants ? 'Desde ' : ''}
            <span className="text-ink font-medium">{formatPrice(minPrice)}</span>
          </p>
        )}
      </div>
      {inStock && (
        <Link
          href={`/producto/${product.slug}`}
          className="text-primary border-primary hover:bg-primary hover:text-surface shrink-0 border px-3 py-1.5 text-xs font-medium tracking-wide uppercase transition-colors"
          aria-label={`Comprar ${product.name}`}
        >
          Comprar
        </Link>
      )}
    </article>
  );
}
