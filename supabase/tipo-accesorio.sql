-- Marca los productos de la marca Granalto (los accesorios importados de la
-- web vieja) con Tipo = Accesorio, si todavía no tienen tipo.
update public.products p
set tenax_category = 'accesorio'
from public.categories c
where p.category_id = c.id and c.slug = 'granalto' and p.tenax_category is null;
