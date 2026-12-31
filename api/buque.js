/* Prévia do link de um buquê no WhatsApp e nas redes sociais.
   Esses serviços não executam o JavaScript do site, então o vercel.json manda só
   os robôs deles para cá. As pessoas continuam abrindo o site normalmente. */
import process from 'node:process';
import { faixaDeIds, linkDoBuque } from '../src/lib/linkBuque.js';

const SITE = 'https://site-petalmzde.vercel.app';
const DESCRICAO = 'Buquês únicos e duradouros para decorar seu lar ou presentear quem você ama.';

const escapar = (texto) =>
  String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const resumir = (texto) => {
  const linha = texto.replace(/\s+/g, ' ').trim();
  return linha.length > 160 ? `${linha.slice(0, 157)}…` : linha;
};

async function buscarBuque(ref) {
  const faixa = faixaDeIds(ref);
  if (!faixa) return null;
  const chave = process.env.VITE_SUPABASE_ANON_KEY;
  const busca = new URLSearchParams({ select: '*', active: 'eq.true', limit: '1' });
  busca.append('id', `gte.${faixa[0]}`);
  busca.append('id', `lte.${faixa[1]}`);
  const resposta = await fetch(`${process.env.VITE_SUPABASE_URL}/rest/v1/products?${busca}`, {
    headers: { apikey: chave, Authorization: `Bearer ${chave}` },
  });
  if (!resposta.ok) throw new Error(`Supabase respondeu ${resposta.status}`);
  return (await resposta.json())[0] || null;
}

export default async function handler(req, res) {
  let buque = null;
  let status = 200;
  try {
    buque = await buscarBuque([req.query.ref].flat()[0]);
    if (!buque) status = 404;
  } catch (e) {
    console.error('Erro ao montar a prévia do buquê:', e);
    status = 503;
  }

  const titulo = escapar(buque ? `${buque.name} — petalmzde` : 'petalmzde — Flores Personalizadas');
  const descricao = escapar(resumir(buque?.description || '') || DESCRICAO);
  const imagem = escapar(new URL(buque?.image_url || '/Logo.png', SITE).href);
  const url = escapar(SITE + (buque ? linkDoBuque(buque) : '/produtos'));

  res.status(status);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.send(`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>${titulo}</title>
<meta name="description" content="${descricao}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="petalmzde">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${descricao}">
<meta property="og:image" content="${imagem}">
<meta name="twitter:card" content="summary_large_image">
</head>
<body><h1>${titulo}</h1><p>${descricao}</p><a href="${url}">Ver no site</a></body>
</html>`);
}
