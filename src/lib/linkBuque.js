/* Link de cada buquê: /buque/<nome>-<começo do id>.
   A busca usa só o começo do id, então o link continua valendo se o nome mudar.
   Este arquivo também é usado pela função api/buque.js, fora do navegador. */
const slug = (nome) =>
  nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const linkDoBuque = ({ id, name }) =>
  '/buque/' + [slug(name || ''), id.slice(0, 8)].filter(Boolean).join('-');

/* Menor e maior id possíveis para o link, ou null se o link não tiver um id */
export const faixaDeIds = (ref = '') => {
  const inicio = ref.match(/(?:^|-)([0-9a-f]{8})$/i)?.[1].toLowerCase();
  if (!inicio) return null;
  return [`${inicio}-0000-0000-0000-000000000000`, `${inicio}-ffff-ffff-ffff-ffffffffffff`];
};
