import { useRef, useState } from 'react';
import { colors } from '../../styles/theme';
import { btnGhost } from './estilos';

/* Botão que abre a escolha de fotos. O campo de arquivo fica escondido e é recriado
   a cada uso, para o navegador do celular não ficar preso na escolha anterior.
   `onEnviar` recebe a lista de arquivos. */
const BotaoFoto = ({ texto, enviando, multiple = false, onEnviar }) => {
  const campo = useRef(null);
  const [vez, setVez] = useState(0);

  const escolher = async (e) => {
    const arquivos = [...e.target.files];
    if (!arquivos.length) return;
    try {
      await onEnviar(arquivos);
    } finally {
      setVez(v => v + 1);
    }
  };

  return (
    <>
      <button
        type="button"
        disabled={enviando}
        onClick={() => campo.current.click()}
        style={{ ...btnGhost, width: '100%', minHeight: '48px', fontSize: '15px', border: `2px dashed ${colors.purple[300]}`, opacity: enviando ? 0.7 : 1 }}
      >
        {enviando ? 'Enviando…' : texto}
      </button>
      <input
        key={vez} ref={campo} type="file" accept="image/*" multiple={multiple} onChange={escolher}
        tabIndex={-1} aria-hidden="true"
        style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, overflow: 'hidden', pointerEvents: 'none' }}
      />
    </>
  );
};

export default BotaoFoto;
