import { colors, gradients } from '../../styles/theme';
import { waLink } from '../../lib/whatsapp';

const botao = {
  border: 'none', borderRadius: '10px', padding: '12px 20px', fontSize: '14px', fontWeight: 700,
  fontFamily: 'inherit', cursor: 'pointer', textDecoration: 'none', display: 'inline-block',
};

/* Aviso exibido quando a busca no catálogo falha */
const ErroCatalogo = ({ onTentarDeNovo }) => (
  <div role="alert" style={{ textAlign: 'center', padding: '40px 20px', background: colors.lavender[50], border: `1px solid ${colors.purple[200]}`, borderRadius: '16px' }}>
    <p style={{ fontSize: '16px', fontWeight: 700, color: colors.purple[800], marginBottom: '6px' }}>
      Não conseguimos carregar o catálogo
    </p>
    <p style={{ fontSize: '14px', color: colors.gray[600], lineHeight: 1.6, marginBottom: '20px' }}>
      Verifique sua conexão e tente de novo, ou faça seu pedido direto pelo WhatsApp.
    </p>
    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
      <button type="button" onClick={onTentarDeNovo} style={{ ...botao, background: gradients.button, color: 'white' }}>
        Tentar de novo
      </button>
      <a
        href={waLink('Olá! O catálogo do site não abriu para mim. Pode me ajudar com um pedido?')}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...botao, background: colors.purple[100], color: colors.purple[700] }}
      >
        Falar no WhatsApp
      </a>
    </div>
  </div>
);

export default ErroCatalogo;
