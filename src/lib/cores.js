/* Paleta de cores disponíveis para as flores */
export const flowerColors = [
  { name: 'Rosa claro',     hex: '#F7A8C4' },
  { name: 'Rosa escuro',    hex: '#D6336C' },
  { name: 'Lilás',          hex: '#B39DDB' },
  { name: 'Amarelo ouro',   hex: '#F5C518' },
  { name: 'Vermelho',       hex: '#E53935' },
  { name: 'Roxo',           hex: '#7B2CBF' },
  { name: 'Verde claro',    hex: '#A5D6A7' },
  { name: 'Verde musgo',    hex: '#7A8450' },
  { name: 'Verde bandeira', hex: '#2E7D32' },
  { name: 'Branco',         hex: '#FFFFFF' },
  { name: 'Azul claro',     hex: '#90CAF9' },
  { name: 'Azul escuro',    hex: '#0D47A1' },
  { name: 'Azul médio',     hex: '#2196F3' },
  { name: 'Laranja',        hex: '#FB8C00' },
  { name: 'Bege',           hex: '#E3D5B8' },
  { name: 'Preto',          hex: '#212121' },
  { name: 'Marrom',         hex: '#8D5524' },
];

export const hexOf = (name) => flowerColors.find(c => c.name === name)?.hex || '#CCC';
