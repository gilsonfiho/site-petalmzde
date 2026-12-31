import { useState } from 'react';
import { colors } from '../../styles/theme';
import { discountPercent, formatBRL } from '../../lib/catalog';
import { linkDoBuque } from '../../lib/linkBuque';
import { alternarEscolha, faltaPreencher, mensagemDoBuque, totalDoBuque } from '../../lib/personalizacao';
import { waLink } from '../../lib/whatsapp';
import Opcao from './Opcao';

const Compartilhar = ({ nome, link }) => {
  const [aviso, setAviso] = useState('');

  const compartilhar = async () => {
    setAviso('');
    try {
      if (navigator.share) {
        await navigator.share({ title: nome, url: link });
      } else {
        await navigator.clipboard.writeText(link);
        setAviso('Link copiado!');
      }
    } catch (e) {
      if (e.name !== 'AbortError') setAviso(`Copie o link: ${link}`); // AbortError: a pessoa fechou a janela
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={compartilhar}
        style={{
          width: '100%', padding: '12px 16px', borderRadius: '10px', border: `1px solid ${colors.purple[300]}`, background: 'white',
          color: colors.purple[700], fontSize: '14px', fontWeight: 700, cursor: 'pointer',
        }}
      >
        Compartilhar este buquê
      </button>
      <p role="status" style={{ fontSize: '13px', color: colors.purple[700], textAlign: 'center', overflowWrap: 'anywhere' }}>{aviso}</p>
    </>
  );
};

/* Nome, preço, descrição, personalização e botão do pedido */
const Pedido = ({ buque, isMobile }) => {
  const [escolhas, setEscolhas] = useState({});
  const { name, description, price, oldPrice, options } = buque;

  const link = window.location.origin + linkDoBuque(buque);
  const total = totalDoBuque(buque, escolhas);
  const falta = faltaPreencher(options, escolhas);
  const pronto = falta.length === 0;
  const off = discountPercent(price, oldPrice);

  return (
    <div style={{ display: 'grid', gap: '22px' }}>
      <div>
        <h1 style={{ fontSize: isMobile ? '26px' : '34px', fontWeight: 800, color: colors.gray[900], lineHeight: 1.2, marginBottom: '12px', overflowWrap: 'anywhere' }}>{name}</h1>
        <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '10px' }}>
          <strong style={{ fontSize: '26px', color: colors.purple[700] }}>{formatBRL(price)}</strong>
          {oldPrice && <span style={{ fontSize: '15px', color: colors.gray[500], textDecoration: 'line-through' }}>{formatBRL(oldPrice)}</span>}
          {off > 0 && <span style={{ fontSize: '12px', fontWeight: 700, color: 'white', background: '#2E7D32', padding: '3px 9px', borderRadius: '7px' }}>{off}% OFF</span>}
        </div>
      </div>

      {description && (
        <p style={{ fontSize: '16px', lineHeight: 1.7, color: colors.gray[700], whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{description}</p>
      )}

      {options.length > 0 && (
        <section style={{ display: 'grid', gap: '20px', borderTop: `1px solid ${colors.purple[200]}`, paddingTop: '20px' }}>
          <h2 style={{ fontSize: '19px', fontWeight: 800, color: colors.purple[800] }}>Personalize o seu</h2>
          {options.map(o => (
            <Opcao
              key={o.id}
              opcao={o}
              valor={escolhas[o.id]}
              onAlternar={nome => setEscolhas(atual => alternarEscolha(atual, o, nome))}
              onTexto={texto => setEscolhas(atual => ({ ...atual, [o.id]: texto }))}
            />
          ))}
        </section>
      )}

      <div style={{ display: 'grid', gap: '10px', borderTop: `1px solid ${colors.purple[200]}`, paddingTop: '20px' }}>
        {total !== price && (
          <p style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', color: colors.gray[700] }}>
            Total com a personalização
            <strong style={{ fontSize: '22px', color: colors.purple[700] }}>{formatBRL(total)}</strong>
          </p>
        )}
        <p role="status" style={{ fontSize: '14px', fontWeight: 600, color: '#9A4B00' }}>
          {!pronto && `Falta preencher: ${falta.join(', ')}`}
        </p>
        <a
          aria-disabled={!pronto}
          href={pronto ? waLink(mensagemDoBuque(buque, escolhas, link)) : undefined}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textAlign: 'center', padding: '15px 16px', borderRadius: '10px', fontSize: '16px', fontWeight: 700,
            background: pronto ? '#0F7A5F' : '#E0E0E0', color: pronto ? 'white' : '#6B6B6B', cursor: pronto ? 'pointer' : 'not-allowed',
          }}
        >
          Pedir pelo WhatsApp
        </a>
        <Compartilhar nome={name} link={link} />
      </div>
    </div>
  );
};

export default Pedido;
