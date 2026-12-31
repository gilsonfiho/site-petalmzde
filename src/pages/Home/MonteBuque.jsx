import { useState } from 'react';
import { fetchMonteItems, fetchSizes, formatBRL } from '../../lib/catalog';
import { useCarregar } from '../../lib/useCarregar';
import { waLink } from '../../lib/whatsapp';
import {
  SEM_COR, totalDaFlor, totalDeFlores, mudarCor, tirarFlor, escolherCor, linhasDeFlores, pendencias,
} from '../../lib/pedido';
import ErroCatalogo from '../../components/ErroCatalogo';
import { colors } from '../../styles/theme';

const buscarTudo = () =>
  Promise.all([fetchMonteItems(), fetchSizes()]).then(([itens, sizes]) => ({ ...itens, sizes }));

const VAZIO = { flores: [], ornamentacoes: [], adicionais: [], sizes: [] };

/* Paleta de cores disponíveis para as flores */
const flowerColors = [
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

const hexOf = (name) => flowerColors.find(c => c.name === name)?.hex || '#CCC';

/* Botão redondo de + e − de uma cor */
const BotaoCor = ({ label, onClick, disabled, children }) => (
  <button
    type="button" aria-label={label} onClick={onClick} disabled={disabled}
    style={{
      width: '26px', height: '26px', borderRadius: '50%', border: 'none', flexShrink: 0, lineHeight: 1,
      background: disabled ? '#E0E0E0' : colors.purple[100], color: disabled ? '#9E9E9E' : colors.purple[700],
      fontSize: '15px', fontWeight: 700, cursor: disabled ? 'not-allowed' : 'pointer', fontFamily: 'inherit',
    }}
  >
    {children}
  </button>
);

/* ── Card individual de item (flor / ornamentação / adicional) ──
   `cores` só vem nas flores que têm escolha de cor: { [cor]: quantidade } */
const ItemCard = ({ item, qty, onInc, onDec, isMobile, cores, onEscolherCor, onMudarCor, incDisabled, priceLabel }) => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const semCor = cores?.[SEM_COR] || 0;
  const coresEscolhidas = Object.entries(cores || {}).filter(([cor]) => cor !== SEM_COR);
  const podeEscolher = semCor > 0 || !incDisabled;
  const paletaVisivel = paletteOpen && podeEscolher;
  const aumentar = () => {
    onInc();
    if (cores) setPaletteOpen(true);
  };
  return (
  <div style={{
    background: '#F0F7F0',
    border: '1px solid #C8E6C9',
    borderRadius: '16px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    opacity: incDisabled && qty === 0 ? 0.55 : 1,
    transition: 'opacity 0.2s',
  }}>
    <div style={{ width: '100%', aspectRatio: '1 / 1', overflow: 'hidden' }}>
      <img src={item.image} alt={item.name} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </div>
    <div style={{ padding: isMobile ? '10px' : '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, gap: '10px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '6px', minHeight: isMobile ? '32px' : '36px' }}>
        <p style={{ fontSize: isMobile ? '11px' : '13px', fontWeight: 600, color: '#2E4A2E', lineHeight: 1.35, margin: 0 }}>
          {item.name}
        </p>
        {priceLabel && (
          <span style={{ fontSize: isMobile ? '11px' : '12px', fontWeight: 700, color: colors.purple[700] }}>{priceLabel}</span>
        )}
        {cores && (
          <>
            {coresEscolhidas.map(([cor, qtd]) => (
              <div key={cor} style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px 6px', width: '100%' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', flex: '1 1 72px', fontSize: isMobile ? '11px' : '12px', fontWeight: 600, color: '#2E4A2E' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: hexOf(cor), border: '1px solid rgba(0,0,0,0.2)', flexShrink: 0 }} />
                  {cor}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <BotaoCor label={`Diminuir ${item.name} ${cor}`} onClick={() => onMudarCor(cor, -1)}>−</BotaoCor>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#2E4A2E', minWidth: '12px', textAlign: 'center' }}>{qtd}</span>
                  <BotaoCor label={`Aumentar ${item.name} ${cor}`} onClick={() => onMudarCor(cor, 1)} disabled={incDisabled}>+</BotaoCor>
                </span>
              </div>
            ))}
            {podeEscolher && (
              <button
                type="button"
                aria-expanded={paletaVisivel}
                onClick={() => setPaletteOpen(o => !o)}
                style={{
                  background: semCor ? colors.purple[600] : colors.purple[100],
                  color: semCor ? 'white' : colors.purple[700],
                  fontSize: isMobile ? '11px' : '12px', fontWeight: 700, textAlign: 'left',
                  padding: '6px 10px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                {semCor ? `🎨 Escolha a cor de ${semCor}` : coresEscolhidas.length ? '🎨 Adicionar outra cor' : '🎨 Escolha a cor'}
              </button>
            )}
            {paletaVisivel && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '8px', background: 'white', borderRadius: '10px', border: `1px solid ${colors.purple[200]}`, width: '100%', boxSizing: 'border-box' }}>
                {flowerColors.map(c => (
                  <button
                    key={c.name} type="button" title={c.name} aria-label={c.name}
                    onClick={() => { onEscolherCor(c.name); if (semCor <= 1) setPaletteOpen(false); }}
                    style={{
                      width: '24px', height: '24px', borderRadius: '50%', background: c.hex,
                      border: c.name === 'Branco' ? '1px solid #CCC' : '1px solid rgba(0,0,0,0.1)',
                      cursor: 'pointer', padding: 0, flexShrink: 0,
                    }}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
        <button
          onClick={onDec}
          disabled={qty === 0}
          style={{
            width: isMobile ? '28px' : '32px', height: isMobile ? '28px' : '32px', borderRadius: '50%', border: 'none',
            background: qty === 0 ? '#E0E0E0' : colors.purple[600], color: qty === 0 ? '#BDBDBD' : 'white',
            fontSize: '18px', fontWeight: 700, cursor: qty === 0 ? 'default' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, flexShrink: 0,
          }}
          aria-label={`Diminuir ${item.name}`}
        >
          −
        </button>
        <span style={{ fontSize: isMobile ? '16px' : '18px', fontWeight: 700, color: '#2E4A2E', minWidth: '20px', textAlign: 'center' }}>{qty}</span>
        <button
          onClick={aumentar}
          disabled={incDisabled}
          title={incDisabled ? 'Limite atingido' : undefined}
          style={{
            width: isMobile ? '28px' : '32px', height: isMobile ? '28px' : '32px', borderRadius: '50%', border: 'none',
            background: incDisabled ? '#E0E0E0' : colors.purple[600], color: incDisabled ? '#BDBDBD' : 'white',
            fontSize: '18px', fontWeight: 700, cursor: incDisabled ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, flexShrink: 0,
          }}
          aria-label={`Aumentar ${item.name}`}
        >
          +
        </button>
      </div>
    </div>
  </div>
  );
};

/* ── Componente principal ── */
const MonteBuque = ({ isMobile }) => {
  const { dados, carregando, erro, tentarDeNovo } = useCarregar(buscarTudo);
  const { flores, ornamentacoes, adicionais, sizes } = dados || VAZIO;

  const [sizeId, setSizeId]           = useState(null);
  const [florSel, setFlorSel]         = useState({});
  const [ornQty, setOrnQty]           = useState({});
  const [adicQty, setAdicQty]         = useState({});

  const size = sizes.find(s => s.id === sizeId) || null;
  const capacity = size ? size.flowers : 0;
  const ornamentMax = size ? size.ornamentMax : 0;
  const totalFlowers = totalDeFlores(florSel);
  const flowersLeft = capacity - totalFlowers;
  const totalOrnaments = Object.values(ornQty).reduce((a, b) => a + b, 0);
  const ornamentsLeft = ornamentMax - totalOrnaments;

  // Trocar de tamanho reinicia flores e ornamentações (evita estado inválido)
  const selectSize = (id) => {
    setSizeId(id);
    setFlorSel({});
    setOrnQty({});
  };

  const adicionaisTotal = adicionais.reduce((sum, a) => sum + (a.price || 0) * (adicQty[a.id] || 0), 0);
  const total = (size ? size.price : 0) + adicionaisTotal;

  const selFlores = linhasDeFlores(flores, florSel);
  const selOrn = ornamentacoes.filter(o => ornQty[o.id] > 0);
  const selAdic = adicionais.filter(a => adicQty[a.id] > 0);
  const falta = pendencias(size, flores, florSel);
  const canFinalize = falta.length === 0;

  const buildMsg = () => {
    const lines = ['Olá! Gostaria de montar um buquê personalizado.\n'];
    if (size) lines.push(`*Tamanho:* ${size.label} (${size.flowers} flores) — ${formatBRL(size.price)}`);
    if (selFlores.length) {
      lines.push('\n*Flores:*');
      selFlores.forEach(({ nome, cor, qtd }) => {
        lines.push(`- ${nome}${cor ? ` (cor: ${cor})` : ''}: ${qtd}x`);
      });
    }
    if (selOrn.length) {
      lines.push('\n*Ornamentações:*');
      selOrn.forEach(o => lines.push(`- ${o.name}: ${ornQty[o.id]}x`));
    }
    if (selAdic.length) {
      lines.push('\n*Adicionais:*');
      selAdic.forEach(a => lines.push(`- ${a.name}: ${adicQty[a.id]}x (${formatBRL(a.price || 0)})`));
    }
    lines.push(`\n*Total: ${formatBRL(total)}*`);
    return lines.join('\n');
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
    gap: isMobile ? '12px' : '16px',
  };

  const SectionTitle = ({ emoji, label, hint }) => (
    <div style={{ margin: '0 0 14px' }}>
      <h3 style={{ fontSize: isMobile ? '15px' : '17px', fontWeight: 700, color: colors.purple[800], margin: 0 }}>
        {emoji} {label}
      </h3>
      {hint && <p style={{ fontSize: '12px', color: colors.purple[500], margin: '2px 0 0' }}>{hint}</p>}
    </div>
  );

  /* Painel de resumo */
  const renderResumo = (mobile) => (
    <div style={mobile ? {
      position: 'sticky', bottom: 0, margin: '24px -20px 0', background: 'white',
      borderTop: `2px solid ${colors.purple[200]}`, padding: '12px 20px 16px', zIndex: 600, boxShadow: '0 -4px 20px rgba(91,61,143,0.13)',
    } : {
      width: '270px', flexShrink: 0, position: 'sticky', top: '80px', background: 'white',
      border: `1px solid ${colors.purple[200]}`, borderRadius: '16px', padding: '20px', boxShadow: '0 4px 20px rgba(91,61,143,0.10)', alignSelf: 'flex-start',
    }}>
      {!mobile && <h4 style={{ fontWeight: 700, fontSize: '15px', color: colors.purple[800], margin: '0 0 14px' }}>🛒 Resumo do pedido</h4>}

      {!size ? (
        null
      ) : (
        <div style={{ margin: mobile ? '0 0 8px' : '0 0 14px', maxHeight: mobile ? '90px' : 'none', overflowY: mobile ? 'auto' : 'visible' }}>
          <div style={{ fontSize: mobile ? '12px' : '13px', color: colors.purple[800], fontWeight: 700 }}>
            {size.label} · {size.flowers} flores
          </div>
          <div style={{ fontSize: '12px', color: colors.purple[500], marginBottom: '6px' }}>
            {totalFlowers}/{capacity} flores selecionadas
          </div>
          {selFlores.map(({ id, nome, cor, qtd, faltaCor }) => (
            <div key={id + cor} style={{ fontSize: '12px', color: colors.purple[800], display: 'flex', justifyContent: 'space-between', gap: '6px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                {cor && <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: hexOf(cor), border: '1px solid rgba(0,0,0,0.15)', flexShrink: 0 }} />}
                {nome}{cor && ` · ${cor}`}{faltaCor && ' · sem cor'}
              </span>
              <span style={{ fontWeight: 700 }}>×{qtd}</span>
            </div>
          ))}
          {selOrn.map(o => (
            <div key={o.id} style={{ fontSize: '12px', color: colors.purple[700], display: 'flex', justifyContent: 'space-between' }}>
              <span>✦ {o.name}</span><span style={{ fontWeight: 700 }}>×{ornQty[o.id]}</span>
            </div>
          ))}
          {selAdic.map(a => (
            <div key={a.id} style={{ fontSize: '12px', color: colors.purple[700], display: 'flex', justifyContent: 'space-between' }}>
              <span>+ {a.name}</span><span style={{ fontWeight: 700 }}>×{adicQty[a.id]}</span>
            </div>
          ))}
        </div>
      )}

      {size && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: `1px solid ${colors.purple[200]}`, paddingTop: '10px', marginBottom: '12px' }}>
          <span style={{ fontSize: '13px', color: colors.gray[600] }}>Total</span>
          <strong style={{ fontSize: mobile ? '18px' : '20px', color: colors.purple[700] }}>{formatBRL(total)}</strong>
        </div>
      )}

      <p role="status" style={{ fontSize: '13px', fontWeight: 600, color: '#9A4B00', textAlign: 'center', margin: canFinalize ? 0 : '0 0 8px' }}>
        {falta.join(' · ')}
      </p>

      <a
        aria-disabled={!canFinalize}
        href={canFinalize ? waLink(buildMsg()) : undefined}
        target={canFinalize ? '_blank' : undefined}
        rel="noopener noreferrer"
        onClick={!canFinalize ? e => e.preventDefault() : undefined}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          background: canFinalize ? 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' : '#E0E0E0',
          color: canFinalize ? 'white' : '#9E9E9E', fontWeight: 700, fontSize: mobile ? '15px' : '14px',
          padding: mobile ? '13px 16px' : '12px 16px', borderRadius: '10px', textDecoration: 'none',
          cursor: canFinalize ? 'pointer' : 'not-allowed', pointerEvents: canFinalize ? 'auto' : 'none',
          boxShadow: canFinalize ? '0 4px 14px rgba(37,211,102,0.30)' : 'none',
        }}
      >
        💬 Finalizar pedido via WhatsApp
      </a>
    </div>
  );

  if (erro) return <ErroCatalogo onTentarDeNovo={tentarDeNovo} />;

  return (
    <div>
      <div style={{ display: 'flex', gap: '28px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          {carregando ? (
            /* a altura reservada evita que as seções de baixo pulem para dentro da tela */
            <p style={{ color: colors.purple[400], fontSize: '14px', padding: '20px 0', minHeight: '150vh' }}>Carregando…</p>
          ) : (
          <>
            {/* ── SELETOR DE TAMANHO ── */}
            <SectionTitle emoji="📏" label="1. Escolha o tamanho do buquê" hint="O tamanho define o preço e quantas flores você pode escolher." />
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: isMobile ? '10px' : '12px',
              marginBottom: isMobile ? '28px' : '36px',
            }}>
              {sizes.map(s => {
                const active = s.id === sizeId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectSize(s.id)}
                    style={{
                      textAlign: 'center',
                      background: active ? colors.purple[600] : 'white',
                      color: active ? 'white' : colors.purple[700],
                      border: `2px solid ${active ? colors.purple[600] : colors.purple[200]}`,
                      borderRadius: '12px', padding: '12px 14px', cursor: 'pointer', fontFamily: 'inherit',
                      transition: 'all 0.15s',
                    }}
                  >
                    <div style={{ fontSize: isMobile ? '18px' : '20px', fontWeight: 800 }}>{s.flowers} flores</div>
                    <div style={{ fontSize: '11px', opacity: 0.85, margin: '1px 0 4px' }}>{s.label}</div>
                    <div style={{ fontSize: isMobile ? '14px' : '15px', fontWeight: 800 }}>{formatBRL(s.price)}</div>
                  </button>
                );
              })}
            </div>

            {/* ── FLORES ── */}
            <SectionTitle
              emoji="🌷"
              label="2. Escolha as flores"
              hint={size ? `${totalFlowers}/${capacity} selecionadas${flowersLeft === 0 ? ' · limite atingido' : ` · ${flowersLeft === 1 ? 'falta' : 'faltam'} ${flowersLeft}`}` : 'Escolha um tamanho primeiro.'}
            />
            {flores.length === 0 ? (
              <p style={{ color: '#9E9E9E', fontSize: '14px' }}>Nenhuma flor disponível</p>
            ) : (
              <div style={gridStyle}>
                {flores.map(f => (
                  <ItemCard
                    key={f.id}
                    item={f}
                    qty={totalDaFlor(florSel, f.id)}
                    isMobile={isMobile}
                    cores={f.fixedColor ? null : florSel[f.id] || {}}
                    onEscolherCor={(cor) => setFlorSel(sel => escolherCor(sel, f.id, cor, capacity))}
                    onMudarCor={(cor, delta) => setFlorSel(sel => (delta > 0 && totalDeFlores(sel) >= capacity ? sel : mudarCor(sel, f.id, cor, delta)))}
                    incDisabled={!size || flowersLeft <= 0}
                    onInc={() => setFlorSel(sel => (totalDeFlores(sel) >= capacity ? sel : mudarCor(sel, f.id, SEM_COR, 1)))}
                    onDec={() => setFlorSel(sel => tirarFlor(sel, f.id))}
                  />
                ))}
              </div>
            )}

            {/* ── ORNAMENTAÇÕES ── */}
            {ornamentacoes.length > 0 && (
              <>
                <div style={{ margin: isMobile ? '28px 0 0' : '36px 0 0' }}>
                  <SectionTitle
                    emoji="🌿"
                    label="3. Ornamentações"
                    hint={size ? `${totalOrnaments}/${ornamentMax} no total${ornamentsLeft <= 0 ? ' · limite atingido' : ' · opcional'}` : 'Escolha um tamanho primeiro.'}
                  />
                </div>
                <div style={gridStyle}>
                  {ornamentacoes.map(o => (
                    <ItemCard
                      key={o.id}
                      item={o}
                      qty={ornQty[o.id] || 0}
                      isMobile={isMobile}
                      incDisabled={!size || ornamentsLeft <= 0}
                      onInc={() => { if (size && ornamentsLeft > 0) setOrnQty(q => ({ ...q, [o.id]: (q[o.id] || 0) + 1 })); }}
                      onDec={() => setOrnQty(q => ({ ...q, [o.id]: Math.max(0, (q[o.id] || 0) - 1) }))}
                    />
                  ))}
                </div>
              </>
            )}

            {/* ── ADICIONAIS ── */}
            <div style={{ margin: isMobile ? '28px 0 0' : '36px 0 0' }}>
              <SectionTitle emoji="✨" label="4. Adicionais" hint={size ? 'Itens extras com valor por unidade.' : 'Escolha um tamanho primeiro.'} />
            </div>
            {adicionais.length === 0 ? (
              <p style={{ color: '#9E9E9E', fontSize: '14px' }}>Nenhum adicional disponível</p>
            ) : (
              <div style={gridStyle}>
                {adicionais.map(a => (
                  <ItemCard
                    key={a.id}
                    item={a}
                    qty={adicQty[a.id] || 0}
                    isMobile={isMobile}
                    priceLabel={formatBRL(a.price || 0)}
                    incDisabled={!size}
                    onInc={() => { if (size) setAdicQty(q => ({ ...q, [a.id]: (q[a.id] || 0) + 1 })); }}
                    onDec={() => setAdicQty(q => ({ ...q, [a.id]: Math.max(0, (q[a.id] || 0) - 1) }))}
                  />
                ))}
              </div>
            )}
          </>
          )}
        </div>

        {!isMobile && renderResumo(false)}
      </div>

      {isMobile && renderResumo(true)}
    </div>
  );
};

export default MonteBuque;
