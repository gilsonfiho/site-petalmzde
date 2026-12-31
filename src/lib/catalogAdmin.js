import { supabase } from './supabase';
import { mapProduct, mapItem, mapSize } from './catalog';
import { reduzirImagem } from './reduzirImagem';

/* Quando as regras de acesso bloqueiam uma edição ou exclusão, o Supabase responde
   sem erro e com zero linhas. Aqui isso vira um erro para o painel mostrar. */
const exigirAlteracao = ({ data, error }) => {
  if (error) throw error;
  if (!data?.length) {
    throw new Error('nada foi alterado. O registro pode não existir mais ou seu acesso pode ter expirado. Atualize a página e entre de novo.');
  }
};

/* ───────── Admin: leitura completa (inclui inativos) ───────── */
export async function fetchAllProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data.map(mapProduct);
}

export async function fetchAllItems() {
  const { data, error } = await supabase
    .from('monte_buque_items')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data.map(mapItem);
}

/* ───────── Admin: upload de imagem para o Storage ───────── */
export async function uploadImage(original, folder = 'uploads') {
  const file = await reduzirImagem(original);
  const ext = file.name.split('.').pop();
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from('catalog').upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw error;
  const { data } = supabase.storage.from('catalog').getPublicUrl(path);
  return data.publicUrl;
}

/* ───────── Admin: CRUD de produtos ───────── */
export async function saveProduct(product) {
  const row = {
    name: product.name,
    image_url: product.image,
    price: product.price,
    old_price: product.oldPrice || null,
    sort_order: product.sortOrder ?? 0,
    active: product.active ?? true,
  };
  if (product.id) {
    exigirAlteracao(await supabase.from('products').update(row).eq('id', product.id).select('id'));
  } else {
    const { error } = await supabase.from('products').insert(row);
    if (error) throw error;
  }
}

/* Conteúdo da página do buquê. A primeira foto é a capa, usada também no catálogo. */
export async function saveProductPage(id, { name, description, photos, options }) {
  const [capa, ...extras] = photos;
  const resposta = await supabase.from('products')
    .update({ name, description, image_url: capa || null, images: extras, options })
    .eq('id', id)
    .select('id');
  if (resposta.error?.code === 'PGRST204') {
    throw new Error('o banco de dados ainda não tem os campos da página do buquê. Rode o arquivo supabase/pagina-do-buque.sql no Supabase.');
  }
  exigirAlteracao(resposta);
}

export async function deleteProduct(id) {
  exigirAlteracao(await supabase.from('products').delete().eq('id', id).select('id'));
}

/* ───────── Admin: CRUD de itens do Monte seu Buquê ───────── */
export async function saveItem(item) {
  const row = {
    name: item.name,
    image_url: item.image,
    category: item.category,
    fixed_color: item.fixedColor ?? false,
    price: item.category === 'adicional' ? (item.price || 0) : null,
    sort_order: item.sortOrder ?? 0,
    active: item.active ?? true,
  };
  if (item.id) {
    exigirAlteracao(await supabase.from('monte_buque_items').update(row).eq('id', item.id).select('id'));
  } else {
    const { error } = await supabase.from('monte_buque_items').insert(row);
    if (error) throw error;
  }
}

export async function deleteItem(id) {
  exigirAlteracao(await supabase.from('monte_buque_items').delete().eq('id', id).select('id'));
}

/* ───────── Admin: CRUD de tamanhos do Monte seu Buquê ───────── */
export async function fetchAllSizes() {
  const { data, error } = await supabase
    .from('monte_buque_sizes')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data.map(mapSize);
}

export async function saveSize(size) {
  const row = {
    flowers: Number(size.flowers) || 0,
    label: size.label,
    price: Number(size.price) || 0,
    ornament_max: Number(size.ornamentMax) || 0,
    sort_order: size.sortOrder ?? 0,
    active: size.active ?? true,
  };
  if (size.id) {
    exigirAlteracao(await supabase.from('monte_buque_sizes').update(row).eq('id', size.id).select('id'));
  } else {
    const { error } = await supabase.from('monte_buque_sizes').insert(row);
    if (error) throw error;
  }
}

export async function deleteSize(id) {
  exigirAlteracao(await supabase.from('monte_buque_sizes').delete().eq('id', id).select('id'));
}
