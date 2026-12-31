import { flowerColors } from '../../lib/cores';
import { TIPOS } from '../../lib/personalizacao';
import { colors } from '../../styles/theme';
import { novaEscolha, novaOpcao } from './opcoes';
import { btnDanger, btnSmall, inputStyle, labelStyle } from './estilos';

const marcar = { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: colors.gray[700] };

const EscolherCores = ({ choices, onMudar }) => {
  const alternar = (name) => onMudar(
    choices.some(c => c.name === name) ? choices.filter(c => c.name !== name) : [...choices, { ...novaEscolha(), name }],
  );
  const todas = choices.length === flowerColors.length;
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {flowerColors.map(({ name, hex }) => {
          const ativa = choices.some(c => c.name === name);
          return (
            <button
              key={name} type="button" aria-pressed={ativa} onClick={() => alternar(name)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 10px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer',
                border: `2px solid ${ativa ? colors.purple[600] : colors.gray[200]}`, background: ativa ? colors.purple[100] : 'white',
                color: ativa ? colors.purple[800] : colors.gray[600], fontWeight: ativa ? 700 : 500,
              }}
            >
              <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: hex, border: '1px solid rgba(0,0,0,0.2)' }} />
              {name}
            </button>
          );
        })}
      </div>
      <button
        type="button" style={{ ...btnSmall, marginTop: '10px' }}
        onClick={() => onMudar(todas ? [] : flowerColors.map(({ name }) => choices.find(c => c.name === name) || { ...novaEscolha(), name }))}
      >
        {todas ? 'Desmarcar todas' : 'Marcar todas'}
      </button>
    </>
  );
};

const ListaDeEscolhas = ({ choices, onMudar }) => {
  const mudar = (key, campo) => onMudar(choices.map(c => (c.key === key ? { ...c, ...campo } : c)));
  return (
    <>
      <div style={{ display: 'grid', gap: '8px' }}>
        {choices.map((c, i) => (
          <div key={c.key} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input aria-label={`Escolha ${i + 1}`} placeholder="Ex.: Led" value={c.name} onChange={e => mudar(c.key, { name: e.target.value })} style={{ ...inputStyle, flex: 1, minWidth: 0 }} />
            <input aria-label={`Valor extra da escolha ${i + 1} em reais`} placeholder="+ R$ 0,00" type="number" min="0" step="0.01" value={c.price} onChange={e => mudar(c.key, { price: e.target.value })} style={{ ...inputStyle, width: '110px' }} />
            <button type="button" aria-label={`Remover escolha ${i + 1}`} onClick={() => onMudar(choices.filter(x => x.key !== c.key))} style={btnDanger}>✕</button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => onMudar([...choices, novaEscolha()])} style={{ ...btnSmall, marginTop: '10px' }}>+ Escolha</button>
    </>
  );
};

/* Lista de opções de personalização de um buquê */
const EditorOpcoes = ({ opcoes, onMudar }) => {
  const mudar = (id, campo) => onMudar(atual => atual.map(o => (o.id === id ? { ...o, ...campo } : o)));

  return (
    <div style={{ display: 'grid', gap: '14px' }}>
      {opcoes.map(o => (
        <div key={o.id} style={{ border: `1px solid ${colors.purple[200]}`, borderRadius: '12px', padding: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '13px', color: colors.purple[600] }}>{TIPOS[o.type]}</strong>
            <button type="button" aria-label={`Remover opção ${o.title}`} onClick={() => onMudar(atual => atual.filter(x => x.id !== o.id))} style={btnDanger}>Remover</button>
          </div>
          <label style={labelStyle} htmlFor={`titulo-${o.id}`}>Título que o cliente vê</label>
          <input id={`titulo-${o.id}`} value={o.title} placeholder="Ex.: Adicionais" onChange={e => mudar(o.id, { title: e.target.value })} style={{ ...inputStyle, marginBottom: '12px' }} />
          {o.type === 'cores' && <EscolherCores choices={o.choices} onMudar={choices => mudar(o.id, { choices })} />}
          {o.type === 'opcoes' && <ListaDeEscolhas choices={o.choices} onMudar={choices => mudar(o.id, { choices })} />}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px', marginTop: '12px' }}>
            <label style={marcar}>
              <input type="checkbox" checked={o.required} onChange={e => mudar(o.id, { required: e.target.checked })} />
              Obrigatório
            </label>
            {o.type !== 'texto' && (
              <label style={marcar}>
                <input type="checkbox" checked={o.multiple} onChange={e => mudar(o.id, { multiple: e.target.checked })} />
                Pode marcar mais de uma
              </label>
            )}
          </div>
        </div>
      ))}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {Object.entries(TIPOS).map(([type, nome]) => (
          <button key={type} type="button" onClick={() => onMudar(atual => [...atual, novaOpcao(type)])} style={btnSmall}>+ {nome}</button>
        ))}
      </div>
    </div>
  );
};

export default EditorOpcoes;
