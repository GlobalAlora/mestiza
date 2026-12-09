-- Soy Mestiza — Categoría "La Obra" y envíos gratuitos regionales
-- 2026-12-09

-- ─── Categoría La Obra ───────────────────────────────────────────────────────
insert into public.categories (id, name, slug, description, position)
values (
  '6e964c74-cd1d-4e1b-a334-7bb0cb81dcce',
  'La Obra',
  'la-obra',
  'Entradas y merchandising de la obra Soy Mestiza',
  0
)
on conflict (id) do nothing;

-- ─── Nuevos métodos de envío gratuitos ───────────────────────────────────────
insert into public.shipping_methods (id, name, type, zones, is_active, position)
values
  (
    '00000000-0000-0000-0003-000000000004',
    'Retiro en teatro — Villa Carlos Paz',
    'theater_pickup',
    '[]'::jsonb,
    true,
    0
  ),
  (
    '00000000-0000-0000-0003-000000000005',
    'Envío gratuito — Córdoba Capital',
    'delivery',
    '[{"name":"Córdoba Capital","base_rate_cents":0}]'::jsonb,
    true,
    3
  ),
  (
    '00000000-0000-0000-0003-000000000006',
    'Envío gratuito — San Juan',
    'delivery',
    '[{"name":"San Juan","base_rate_cents":0}]'::jsonb,
    true,
    4
  )
on conflict (id) do nothing;

-- ─── Reordenar métodos pagos para que gratuitos aparezcan primero ─────────────
update public.shipping_methods set position = 5 where id = '00000000-0000-0000-0003-000000000001';
update public.shipping_methods set position = 6 where id = '00000000-0000-0000-0003-000000000002';
update public.shipping_methods set position = 7 where id = '00000000-0000-0000-0003-000000000003';
