/* Personalização de um buquê.
   Cada opção tem o formato { id, title, type, required, multiple, choices: [{ name, price }] }.
   As escolhas do cliente ficam em { [idDaOpção]: [nomes] } ou, no texto livre, { [idDaOpção]: 'texto' }. */
import { formatBRL } from './formato';

export const TIPOS = {
  cores: 'Cores',
  opcoes: 'Lista de opções',
  texto: 'Texto livre',
};

export const LIMITE_TEXTO = 200;

/* Lê o que veio do banco e descarta o que estiver incompleto */
export const normalizarOpcoes = (opcoes) =>
  (Array.isArray(opcoes) ? opcoes : [])
    .filter((o) => o && o.id && o.title && TIPOS[o.type])
    .map((o) => ({
      id: String(o.id),
      title: String(o.title),
      type: o.type,
      required: Boolean(o.required),
      multiple: o.type !== 'texto' && Boolean(o.multiple),
      choices: o.type === 'texto' || !Array.isArray(o.choices) ? [] : o.choices
        .filter((c) => c?.name)
        .map((c) => ({ name: String(c.name), price: Number(c.price) || 0 })),
    }))
    .filter((o) => o.type === 'texto' || o.choices.length > 0);

/* Marca ou desmarca uma escolha */
export const alternarEscolha = (escolhas, opcao, nome) => {
  const atuais = escolhas[opcao.id] || [];
  let novas;
  if (atuais.includes(nome)) novas = atuais.filter((n) => n !== nome);
  else novas = opcao.multiple ? [...atuais, nome] : [nome];
  return { ...escolhas, [opcao.id]: novas };
};

const escolhidas = (opcao, escolhas) =>
  opcao.choices.filter((c) => (escolhas[opcao.id] || []).includes(c.name));

const textoDe = (opcao, escolhas) => (escolhas[opcao.id] || '').trim();

export const totalDoBuque = (buque, escolhas) =>
  buque.options
    .filter((o) => o.type !== 'texto')
    .flatMap((o) => escolhidas(o, escolhas))
    .reduce((soma, c) => soma + c.price, buque.price);

/* Títulos das opções obrigatórias que ainda não foram preenchidas */
export const faltaPreencher = (opcoes, escolhas) =>
  opcoes
    .filter((o) => o.required && (o.type === 'texto' ? !textoDe(o, escolhas) : !escolhidas(o, escolhas).length))
    .map((o) => o.title);

export const mensagemDoBuque = (buque, escolhas, link) => {
  const linhas = [`Olá! Gostaria de pedir o *${buque.name}* 🌸`, `Valor: ${formatBRL(buque.price)}`];
  const detalhes = buque.options.flatMap((o) => {
    const valor = o.type === 'texto'
      ? textoDe(o, escolhas)
      : escolhidas(o, escolhas).map((c) => (c.price > 0 ? `${c.name} (+ ${formatBRL(c.price)})` : c.name)).join(', ');
    return valor ? [`- ${o.title}: ${valor}`] : [];
  });
  if (detalhes.length) linhas.push('', '*Personalização:*', ...detalhes);
  const total = totalDoBuque(buque, escolhas);
  if (total !== buque.price) linhas.push('', `*Total: ${formatBRL(total)}*`);
  linhas.push('', link);
  return linhas.join('\n');
};
