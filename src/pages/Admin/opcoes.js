/* Conversão das opções de personalização entre o banco e o formulário */
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const novaEscolha = () => ({ key: novoId(), name: '', price: '' });

export const novaOpcao = (type) => ({
  id: novoId(),
  title: { cores: 'Cor das flores', opcoes: '', texto: 'Mensagem do cartão' }[type],
  type,
  required: type === 'cores',
  multiple: false,
  choices: type === 'opcoes' ? [novaEscolha()] : [],
});

export const paraFormulario = (opcoes) =>
  opcoes.map((o) => ({
    ...o,
    choices: o.choices.map((c) => ({ key: novoId(), name: c.name, price: c.price || '' })),
  }));

const preenchidas = (o) => o.choices.filter((c) => c.name.trim());

export const paraSalvar = (opcoes) =>
  opcoes.map((o) => ({
    id: o.id,
    title: o.title.trim(),
    type: o.type,
    required: o.required,
    multiple: o.multiple,
    choices: preenchidas(o).map((c) => ({ name: c.name.trim(), price: Number(c.price) || 0 })),
  }));

/* Primeira coisa a corrigir antes de salvar, ou '' se estiver tudo certo */
export const problemaNasOpcoes = (opcoes) => {
  for (const o of opcoes) {
    const titulo = o.title.trim();
    if (!titulo) return 'Dê um título para cada opção de personalização.';
    if (o.type === 'texto') continue;
    const nomes = preenchidas(o).map((c) => c.name.trim());
    if (!nomes.length) return o.type === 'cores' ? `Marque pelo menos uma cor em "${titulo}".` : `Adicione pelo menos uma escolha em "${titulo}".`;
    if (new Set(nomes).size < nomes.length) return `Há escolhas com o mesmo nome em "${titulo}".`;
    if (o.choices.some((c) => !c.name.trim() && Number(c.price) > 0)) return `Há uma escolha com valor e sem nome em "${titulo}".`;
  }
  return '';
};
