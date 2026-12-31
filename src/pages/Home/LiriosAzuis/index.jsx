import { useEffect, useRef, useState } from 'react';
import modelo from '../../../../assets/3d/buque-lirios-azuis.glb?url';
import capa from '../../../../assets/3d/buque-lirios-azuis.webp';
import { colors } from '../../../styles/theme';
import { waLink } from '../../../lib/whatsapp';
import { DURACAO, ETAPAS } from './etapas';

const economizarDados = () => navigator.connection?.saveData === true;

/* Seção da home com a montagem do buquê em 3D.
   O player e o modelo só são baixados quando a seção se aproxima da tela. */
const LiriosAzuis = ({ isMobile }) => {
  const palco = useRef(null);
  const player = useRef(null);
  const [liberado, setLiberado] = useState(false);
  const [estado, setEstado] = useState('capa'); // capa | carregando | pronto | erro
  const [etapa, setEtapa] = useState(-1);
  const [botao, setBotao] = useState('Pausar');

  useEffect(() => {
    if (economizarDados()) return;
    const olho = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      olho.disconnect();
      setLiberado(true);
    }, { rootMargin: '400px 0px' });
    olho.observe(palco.current);
    return () => olho.disconnect();
  }, []);

  useEffect(() => {
    if (!liberado) return;
    let ativo = true;
    setEstado('carregando');

    const aoTocar = (t) => {
      if (!ativo) return;
      setEtapa(ETAPAS.findLastIndex((e) => t >= e.t));
      const tocando = player.current ? player.current.tocando : t < DURACAO;
      setBotao(tocando ? 'Pausar' : t >= DURACAO ? 'Montar de novo' : 'Continuar');
    };

    import('./player')
      .then(({ montarBuque }) => (ativo ? montarBuque(palco.current, { src: modelo, onTempo: aoTocar }) : null))
      .then((p) => {
        if (!p) return;
        if (!ativo) { p.remover(); return; }
        player.current = p;
        setEstado('pronto');
      })
      .catch((e) => {
        console.error('Erro ao abrir o buquê em 3D:', e);
        if (ativo) setEstado('erro');
      });

    return () => {
      ativo = false;
      player.current?.remover();
      player.current = null;
    };
  }, [liberado]);

  const irParaEtapa = (t) => {
    player.current.irPara(t);
    player.current.tocar();
  };
  const alternar = () => {
    const p = player.current;
    if (p.tocando) { p.pausar(); setBotao('Continuar'); } else { p.tocar(); setBotao('Pausar'); }
  };

  const pronto = estado === 'pronto';

  return (
    <section
      aria-labelledby="titulo-lirios"
      style={{
        background: `linear-gradient(135deg, ${colors.purple[800]} 0%, ${colors.purple[600]} 100%)`,
        color: 'white', width: '100%', boxSizing: 'border-box', overflow: 'hidden',
        padding: isMobile ? '48px 20px 40px' : 'clamp(48px, 7vw, 80px) 32px',
      }}
    >
      <div style={{
        maxWidth: '1200px', margin: '0 auto', display: 'grid', alignItems: 'center',
        gridTemplateColumns: isMobile ? 'minmax(0, 1fr)' : 'minmax(0, 5fr) minmax(0, 7fr)',
        gap: isMobile ? '16px' : 'clamp(24px, 4vw, 56px)',
      }}>
        <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
          <h2 id="titulo-lirios" style={{ fontSize: isMobile ? '30px' : 'clamp(34px, 4.4vw, 52px)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '14px' }}>
            Do fio ao laço, tudo feito à mão
          </h2>
          <p style={{ fontSize: isMobile ? '15px' : '18px', lineHeight: 1.7, color: colors.purple[100], maxWidth: '46ch', margin: isMobile ? '0 auto' : '0 0 28px' }}>
            Veja o buquê Lírios Azuis ganhar forma, flor por flor.
            {pronto && ' Arraste para girar.'}
          </p>
          {!isMobile && <BotaoPedir />}
        </div>

        <div>
          <div style={{ position: 'relative', aspectRatio: '1 / 1', maxHeight: isMobile ? 'none' : '600px', margin: isMobile ? '0 -20px' : 0 }}>
            <img
              src={capa}
              alt="Buquê de cinco lírios azuis com folhagem, papel azul e laço branco"
              width="900" height="900" loading="lazy" decoding="async"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', opacity: pronto ? 0 : 1, transition: 'opacity 0.4s', pointerEvents: 'none' }}
            />
            <div
              ref={palco}
              style={{ position: 'absolute', inset: 0, opacity: pronto ? 1 : 0, transition: 'opacity 0.4s' }}
            />
          </div>

          {pronto ? (
            <div style={{ maxWidth: '640px', margin: '8px auto 0' }}>
              <div role="group" aria-label="Etapas da montagem" style={{ display: 'grid', gridTemplateColumns: `repeat(${isMobile ? 3 : 6}, minmax(0, 1fr))`, gap: '6px' }}>
                {ETAPAS.map(({ t, nome }, i) => (
                  <button
                    key={nome} type="button" onClick={() => irParaEtapa(t)}
                    aria-current={i === etapa ? 'step' : undefined}
                    style={{
                      background: 'none', border: 'none', borderTop: `3px solid ${i <= etapa ? '#A9D8FF' : 'rgba(255,255,255,0.3)'}`,
                      color: i === etapa ? '#D3EBFF' : 'white', fontSize: '14px', fontWeight: i === etapa ? 700 : 500,
                      minHeight: '44px', padding: '8px 2px', cursor: 'pointer', fontFamily: 'inherit', transition: 'border-color 0.3s',
                    }}
                  >
                    {nome}
                  </button>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: '10px' }}>
                <button type="button" onClick={alternar} style={botaoClaro}>{botao}</button>
              </div>
            </div>
          ) : (
            <div role="status" style={{ minHeight: isMobile ? '156px' : '106px', display: 'grid', placeContent: 'center', textAlign: 'center', fontSize: '14px', color: colors.purple[100] }}>
              {estado === 'carregando' && 'Carregando a animação…'}
              {estado === 'erro' && 'A animação em 3D não abriu neste aparelho.'}
              {estado === 'capa' && economizarDados() && (
                <button type="button" onClick={() => setLiberado(true)} style={botaoClaro}>Ver a montagem em 3D</button>
              )}
            </div>
          )}
        </div>

        {isMobile && <div style={{ textAlign: 'center' }}><BotaoPedir /></div>}
      </div>
    </section>
  );
};

const botaoClaro = {
  background: 'rgba(255,255,255,0.14)', color: 'white', border: '1px solid rgba(255,255,255,0.4)', borderRadius: '10px',
  minHeight: '44px', padding: '10px 24px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
};

const BotaoPedir = () => (
  <a
    href={waLink('Olá! Vi a animação do Buquê Lírios Azuis no site e quero um igual 🌸')}
    target="_blank"
    rel="noopener noreferrer"
    style={{ display: 'inline-block', background: 'white', color: colors.purple[700], fontWeight: 700, fontSize: '16px', padding: '14px 28px', borderRadius: '10px', textDecoration: 'none' }}
  >
    Quero este buquê
  </a>
);

export default LiriosAzuis;
