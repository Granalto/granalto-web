-- Bloquea de una vez los productos que hoy ya tienen 3 unidades o menos
-- (los nuevos cambios de stock se bloquean solos desde la web).
update public.products
set available = false
where available = true and coalesce(stock, 0) <= 3;
