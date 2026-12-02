-- Actualización de precios y nombres de métodos de envío
-- Precios en centavos: $12.000 = 1.200.000 | $8.000 = 800.000

update public.shipping_methods
set name = 'Envío a domicilio',
    zones = '[{"name":"Todo el país","base_rate_cents":1200000}]'::jsonb
where id = '00000000-0000-0000-0003-000000000001';

update public.shipping_methods
set name = 'Envío a sucursal',
    zones = '[{"name":"Todo el país","base_rate_cents":800000}]'::jsonb
where id = '00000000-0000-0000-0003-000000000002';
