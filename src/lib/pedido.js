/* Regras do pedido do Monte seu Buquê.
   A seleção de flores tem o formato { [idDaFlor]: { [cor]: quantidade } }.
   SEM_COR guarda as unidades de cor fixa e as que ainda esperam uma cor. */
export const SEM_COR = '';

const somar = (obj = {}) => Object.values(obj).reduce((a, b) => a + b, 0);

export const totalDaFlor = (selecao, id) => somar(selecao[id]);

export const totalDeFlores = (selecao) =>
  Object.keys(selecao).reduce((soma, id) => soma + totalDaFlor(selecao, id), 0);

/* Soma `delta` à quantidade de uma cor e descarta as cores zeradas */
export const mudarCor = (selecao, id, cor, delta) => {
  const cores = { ...selecao[id] };
  const qtd = (cores[cor] || 0) + delta;
  if (qtd > 0) cores[cor] = qtd;
  else delete cores[cor];
  return { ...selecao, [id]: cores };
};

/* Tira uma unidade: primeiro as que estão sem cor, depois a última cor escolhida */
export const tirarFlor = (selecao, id) => {
  const cores = Object.keys(selecao[id] || {});
  if (!cores.length) return selecao;
  const cor = cores.includes(SEM_COR) ? SEM_COR : cores[cores.length - 1];
  return mudarCor(selecao, id, cor, -1);
};

/* Dá a cor a uma unidade que está sem cor ou, se não houver, adiciona outra unidade */
export const escolherCor = (selecao, id, cor, capacidade) => {
  if (selecao[id]?.[SEM_COR]) return mudarCor(mudarCor(selecao, id, SEM_COR, -1), id, cor, 1);
  if (totalDeFlores(selecao) >= capacidade) return selecao;
  return mudarCor(selecao, id, cor, 1);
};

/* Linhas do resumo e da mensagem: uma por flor e cor */
export const linhasDeFlores = (flores, selecao) =>
  flores.flatMap((flor) =>
    Object.entries(selecao[flor.id] || {}).map(([cor, qtd]) => ({
      id: flor.id, nome: flor.name, cor, qtd, faltaCor: !flor.fixedColor && cor === SEM_COR,
    })));

/* O que ainda impede o pedido de ser finalizado */
export const pendencias = (tamanho, flores, selecao) => {
  if (!tamanho) return ['Escolha o tamanho do buquê'];
  const lista = [];
  const faltam = tamanho.flowers - totalDeFlores(selecao);
  if (faltam > 0) lista.push(faltam === 1 ? 'Falta 1 flor' : `Faltam ${faltam} flores`);
  const semCor = linhasDeFlores(flores, selecao).filter((l) => l.faltaCor).reduce((s, l) => s + l.qtd, 0);
  if (semCor > 0) lista.push(semCor === 1 ? 'Escolha a cor de 1 flor' : `Escolha a cor de ${semCor} flores`);
  return lista;
};
