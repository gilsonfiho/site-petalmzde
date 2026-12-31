import { useCallback, useEffect, useRef, useState } from 'react';

/* Busca dados ao montar a tela e separa "carregando", "erro" e "pronto".
   `buscar` precisa ser uma função estável (definida fora do componente). */
export function useCarregar(buscar) {
  const [estado, setEstado] = useState({ dados: null, carregando: true, erro: false });
  const pedido = useRef(0);

  const executar = useCallback(() => {
    const atual = ++pedido.current;
    buscar()
      .then((dados) => {
        if (atual === pedido.current) setEstado({ dados, carregando: false, erro: false });
      })
      .catch((e) => {
        console.error('Erro ao carregar o catálogo:', e);
        if (atual === pedido.current) setEstado({ dados: null, carregando: false, erro: true });
      });
  }, [buscar]);

  useEffect(() => {
    executar();
    const contador = pedido;
    return () => { contador.current++; }; // ignora respostas que chegarem depois
  }, [executar]);

  const tentarDeNovo = () => {
    setEstado({ dados: null, carregando: true, erro: false });
    executar();
  };

  return { ...estado, tentarDeNovo };
}
