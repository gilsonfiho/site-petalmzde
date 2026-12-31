import { colors } from '../../styles/theme';
import { formatBRL } from '../../lib/formato';
import { hexOf } from '../../lib/cores';
import { LIMITE_TEXTO } from '../../lib/personalizacao';

const dica = (opcao) => {
  const partes = [opcao.required ? 'obrigatório' : 'opcional'];
  if (opcao.multiple) partes.push('pode marcar mais de uma');
  return partes.join(' · ');
};

/* Uma opção de personalização: cores, lista ou texto livre */
const Opcao = ({ opcao, valor, onAlternar, onTexto }) => {
  const idTitulo = `opcao-${opcao.id}`;
  const titulo = (
    <>
      <span id={idTitulo} style={{ fontSize: '15px', fontWeight: 700, color: colors.purple[800] }}>{opcao.title}</span>
      <span style={{ fontSize: '12px', color: colors.gray[500], marginLeft: '8px' }}>{dica(opcao)}</span>
    </>
  );

  if (opcao.type === 'texto') {
    return (
      <div>
        <p style={{ marginBottom: '8px' }}>{titulo}</p>
        <textarea
          aria-labelledby={idTitulo}
          value={valor || ''}
          onChange={e => onTexto(e.target.value)}
          maxLength={LIMITE_TEXTO}
          rows={3}
          style={{
            width: '100%', padding: '12px', borderRadius: '10px', border: `1px solid ${colors.purple[300]}`, background: 'white',
            fontSize: '16px', fontFamily: 'inherit', color: colors.gray[800], resize: 'vertical',
          }}
        />
      </div>
    );
  }

  const marcadas = valor || [];
  return (
    <div role="group" aria-labelledby={idTitulo}>
      <p style={{ marginBottom: '8px' }}>{titulo}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {opcao.choices.map(({ name, price }) => {
          const ativa = marcadas.includes(name);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={ativa}
              onClick={() => onAlternar(name)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px', minHeight: '42px', padding: '8px 14px', borderRadius: '10px',
                border: `2px solid ${ativa ? colors.purple[600] : colors.purple[200]}`, background: ativa ? colors.purple[100] : 'white',
                color: ativa ? colors.purple[800] : colors.gray[700], fontSize: '14px', fontWeight: 600, cursor: 'pointer', textAlign: 'left',
              }}
            >
              {opcao.type === 'cores' && (
                <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: hexOf(name), border: '1px solid rgba(0,0,0,0.2)', flexShrink: 0 }} />
              )}
              {name}
              {price > 0 && <span style={{ color: colors.purple[600], fontWeight: 700 }}>+ {formatBRL(price)}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Opcao;
