import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import logo from '../../../assets/Logo.png';
import { colors, gradients } from '../../styles/theme';
import { fetchProductByRef } from '../../lib/catalog';
import { useCarregar } from '../../lib/useCarregar';
import { useIsMobile } from '../../lib/useIsMobile';
import ErroCatalogo from '../../components/ErroCatalogo';
import Galeria from './Galeria';
import Pedido from './Pedido';

const link = {
  background: colors.purple[100], color: colors.purple[700], fontWeight: 600, fontSize: '14px',
  padding: '9px 16px', borderRadius: '8px', textDecoration: 'none',
};

const Indisponivel = () => (
  <div style={{ textAlign: 'center', padding: '56px 20px' }}>
    <h1 style={{ fontSize: '24px', fontWeight: 800, color: colors.purple[800], marginBottom: '10px' }}>
      Este buquê não está disponível
    </h1>
    <p style={{ fontSize: '15px', color: colors.gray[600], lineHeight: 1.6, marginBottom: '24px' }}>
      Ele pode ter saído do catálogo ou o link pode estar incompleto.
    </p>
    <Link to="/produtos" style={{ ...link, background: gradients.button, color: 'white', fontWeight: 700, display: 'inline-block' }}>
      Ver todos os buquês
    </Link>
  </div>
);

const Conteudo = ({ linkRef, isMobile }) => {
  const buscar = useCallback(() => fetchProductByRef(linkRef), [linkRef]);
  const { dados: buque, carregando, erro, tentarDeNovo } = useCarregar(buscar);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, []);

  useEffect(() => {
    if (!buque) return;
    const anterior = document.title;
    document.title = `${buque.name} — petalmzde`;
    return () => { document.title = anterior; };
  }, [buque]);

  if (carregando) return <p style={{ textAlign: 'center', color: colors.purple[400], padding: '60px 0', minHeight: '60vh' }}>Carregando…</p>;
  if (erro) return <ErroCatalogo onTentarDeNovo={tentarDeNovo} />;
  if (!buque) return <Indisponivel />;

  return (
    <div style={{
      display: 'grid', alignItems: 'start', gap: isMobile ? '24px' : '48px',
      gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : 'minmax(0, 1fr) minmax(0, 1fr)',
    }}>
      <Galeria nome={buque.name} fotos={[buque.image, ...buque.images].filter(Boolean)} />
      <Pedido buque={buque} isMobile={isMobile} />
    </div>
  );
};

const Buque = () => {
  const { ref } = useParams();
  const isMobile = useIsMobile();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: colors.lavender[50], overflowX: 'clip' }}>
      <header style={{ background: 'white', boxShadow: '0 2px 16px rgba(91,61,143,0.10)', position: 'sticky', top: 0, zIndex: 1000 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '12px 20px' : '14px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/"><img src={logo} alt="Petalmzde, página inicial" style={{ height: isMobile ? '38px' : '46px', objectFit: 'contain' }} /></Link>
          <Link to="/produtos" style={link}>← Todos os buquês</Link>
        </div>
      </header>

      <main style={{ flex: 1, width: '100%', maxWidth: '1100px', margin: '0 auto', padding: isMobile ? '20px 20px 48px' : '44px 32px 72px' }}>
        <Conteudo key={ref} linkRef={ref} isMobile={isMobile} />
      </main>

      <footer style={{ background: gradients.dark, color: 'white', textAlign: 'center', padding: '32px 20px', fontSize: '14px' }}>
        <p style={{ fontWeight: 800, marginBottom: '6px' }}>petalmzde</p>
        <p style={{ opacity: 0.7 }}>Flores personalizadas feitas com amor 💜</p>
      </footer>
    </div>
  );
};

export default Buque;
