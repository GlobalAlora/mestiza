import type { Metadata } from 'next';
import { Suspense } from 'react';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { getCategories } from '@/features/catalog/queries/get-categories';
import {
  getPublishedProductsPage,
  getCatalogCounts,
} from '@/features/catalog/queries/get-products';
import { CatalogShell } from '@/features/catalog/components/catalog-shell';
import { getContentMap, c } from '@/lib/content';

export const revalidate = 3600;

const PAGE_SIZE = 12;

const WINE_PREFIXES = ['vino', 'espumante', 'caja'];
const OBRA_SLUG = 'la-obra';

export const metadata: Metadata = buildMetadata({
  title: `Tienda | ${siteConfig.name}`,
  description:
    'Explorá nuestra colección de vinos y productos regionales del Valle de Calingasta, San Juan.',
  path: '/tienda',
});

type Props = {
  searchParams: Promise<{ categoria?: string; pagina?: string }>;
};

export default async function TiendaPage({ searchParams }: Props) {
  const { categoria, pagina } = await searchParams;
  const page = Math.max(1, parseInt(pagina ?? '1', 10) || 1);

  const [allCategories, content] = await Promise.all([getCategories(), getContentMap()]);

  const wineCategories = allCategories.filter((cat) =>
    WINE_PREFIXES.some((p) => cat.slug.startsWith(p)),
  );
  const otrosCategories = allCategories.filter(
    (cat) => !WINE_PREFIXES.some((p) => cat.slug.startsWith(p)) && cat.slug !== OBRA_SLUG,
  );

  const wineCategoryIds = wineCategories.map((c) => c.id);
  const otrosCategoryIds = otrosCategories.map((c) => c.id);

  const activeTab: 'vinos' | 'otros' = categoria === 'otros' ? 'otros' : 'vinos';
  const activeCategoryIds = activeTab === 'otros' ? otrosCategoryIds : wineCategoryIds;

  const [{ products, total }, counts] = await Promise.all([
    getPublishedProductsPage({
      categoryIds: activeCategoryIds.length > 0 ? activeCategoryIds : undefined,
      page,
      pageSize: PAGE_SIZE,
    }),
    getCatalogCounts(),
  ]);

  const vinosCount = wineCategoryIds.reduce((sum, id) => sum + (counts.byCategory[id] ?? 0), 0);
  const otrosCount = otrosCategoryIds.reduce((sum, id) => sum + (counts.byCategory[id] ?? 0), 0);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <header className="mb-12">
        <p className="text-muted mb-2 font-serif text-sm italic">{siteConfig.name}</p>
        <h1 className="text-primary font-serif text-4xl md:text-5xl">
          {c(content, 'tienda.title', 'Tienda')}
        </h1>
      </header>

      <Suspense>
        <CatalogShell
          products={products}
          activeTab={activeTab}
          vinosCount={vinosCount}
          otrosCount={otrosCount}
          currentPage={page}
          totalPages={totalPages}
        />
      </Suspense>
    </div>
  );
}
