import { discountPercent } from './catalog';

/* O formulário mostra o preço original e a promoção em %, mas a % é arredondada.
   Por isso os valores salvos vão junto e só são refeitos quando um dos dois campos muda. */
export const toFormProduct = (p) => {
  const price = p.oldPrice || p.price; // preço original
  const promo = p.oldPrice ? discountPercent(p.price, p.oldPrice) : 0;
  return {
    id: p.id,
    name: p.name,
    image: p.image || '',
    price,
    promo,
    sortOrder: p.sortOrder || 0,
    active: p.active,
    salvo: { base: price, promo, price: p.price, oldPrice: p.oldPrice },
  };
};

/* Preço e preço original que serão salvos (os mesmos da prévia) */
export const calcularPrecos = (form) => {
  const base = Number(form.price) || 0;
  const promo = Number(form.promo) || 0;
  const { salvo } = form;
  if (salvo && base === salvo.base && promo === salvo.promo) {
    return { price: salvo.price, oldPrice: salvo.oldPrice };
  }
  return promo > 0
    ? { price: +(base * (1 - promo / 100)).toFixed(2), oldPrice: base }
    : { price: base, oldPrice: null };
};
