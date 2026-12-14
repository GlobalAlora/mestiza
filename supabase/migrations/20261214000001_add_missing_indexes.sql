-- Soy Mestiza — índices faltantes detectados en análisis de queries

-- orders.payment_status: usado en el dashboard para calcular ventas aprobadas
-- (SELECT total_cents FROM orders WHERE payment_status = 'approved')
create index if not exists idx_orders_payment_status
  on public.orders (payment_status);

-- orders.created_at DESC: casi todas las consultas de pedidos ordenan por created_at DESC
create index if not exists idx_orders_created_at
  on public.orders (created_at desc);

-- products: índice compuesto (status, created_at DESC) para el patrón más frecuente
-- WHERE status = 'published' ORDER BY created_at DESC
-- permite satisfacer filter + sort en una sola pasada de índice
create index if not exists idx_products_status_date
  on public.products (status, created_at desc);
