export const WA_NUMBER = '5585920057498';

export const waLink = (mensagem) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(mensagem)}`;
