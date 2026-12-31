import { leitura } from './leitura';

/* ───────── Helpers de formatação ───────── */
export const formatBRL = (value) =>
  'R$ ' + Number(value).toFixed(2).replace('.', ',');

export const discountPercent = (price, oldPrice) =>
  oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0;

/* ───────── Normalização (DB → formato usado na UI) ───────── */
export const mapProduct = (p) => ({
  id: p.id,
  name: p.name,
  image: p.image_url,
  price: Number(p.price),
  oldPrice: p.old_price != null ? Number(p.old_price) : null,
  sortOrder: p.sort_order,
  active: p.active,
});

export const mapItem = (i) => ({
  id: i.id,
  name: i.name,
  image: i.image_url,
  category: i.category,
  fixedColor: i.fixed_color,
  price: i.price != null ? Number(i.price) : null,
  sortOrder: i.sort_order,
  active: i.active,
});

export const mapSize = (s) => ({
  id: s.id,
  flowers: s.flowers,
  label: s.label,
  price: Number(s.price),
  ornamentMax: s.ornament_max,
  sortOrder: s.sort_order,
  active: s.active,
});

/* ───────── Leitura pública ───────── */
export async function fetchProducts() {
  const { data, error } = await leitura
    .from('products')
    .select('*')
    .eq('active', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data.map(mapProduct);
}

export async function fetchMonteItems() {
  const { data, error } = await leitura
    .from('monte_buque_items')
    .select('*')
    .eq('active', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  const items = data.map(mapItem);
  return {
    flores: items.filter((i) => i.category === 'flor'),
    ornamentacoes: items.filter((i) => i.category === 'ornamentacao'),
    adicionais: items.filter((i) => i.category === 'adicional'),
  };
}

export async function fetchSizes() {
  const { data, error } = await leitura
    .from('monte_buque_sizes')
    .select('*')
    .eq('active', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data.map(mapSize);
}
