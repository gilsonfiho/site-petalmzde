import { useState } from 'react';
import { saveProductPage, uploadImage } from '../../lib/catalogAdmin';
import { linkDoBuque } from '../../lib/linkBuque';
import { colors } from '../../styles/theme';
import EditorOpcoes from './EditorOpcoes';
import { paraFormulario, paraSalvar, problemaNasOpcoes } from './opcoes';
import { avisoErro, btnDanger, btnGhost, btnPrimary, btnSmall, cardForm, inputStyle, labelStyle } from './estilos';

const secao = { ...cardForm, maxWidth: 'none' };
const tituloSecao = { fontSize: '17px', fontWeight: 700, color: colors.purple[700], marginBottom: '4px' };
const ajuda = { fontSize: '13px', color: colors.gray[600], lineHeight: 1.5, marginBottom: '14px' };

const mover = (lista, de, para) => {
  const nova = [...lista];
  nova.splice(para, 0, ...nova.splice(de, 1));
  return nova;
};

const Fotos = ({ fotos, onMudar, enviando, onEnviar }) => (
  <section style={secao}>
    <h3 style={tituloSecao}>Fotos</h3>
    <p style={ajuda}>A primeira foto é a capa: aparece no catálogo e na prévia do link.</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '14px' }}>
      {fotos.map((foto, i) => (
        <div key={foto} style={{ width: '132px' }}>
          <div style={{ position: 'relative' }}>
            <img src={foto} alt={`Foto ${i + 1}`} style={{ width: '132px', height: '176px', objectFit: 'cover', borderRadius: '10px', background: colors.lavender[200] }} />
            {i === 0 && <span style={{ position: 'absolute', top: '8px', left: '8px', background: colors.purple[700], color: 'white', fontSize: '12px', fontWeight: 700, padding: '3px 8px', borderRadius: '6px' }}>Capa</span>}
          </div>
          <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
            <button type="button" aria-label={`Mover foto ${i + 1} para trás`} disabled={i === 0} onClick={() => onMudar(f => mover(f, i, i - 1))} style={{ ...btnSmall, flex: 1, opacity: i === 0 ? 0.4 : 1 }}>←</button>
            <button type="button" aria-label={`Mover foto ${i + 1} para a frente`} disabled={i === fotos.length - 1} onClick={() => onMudar(f => mover(f, i, i + 1))} style={{ ...btnSmall, flex: 1, opacity: i === fotos.length - 1 ? 0.4 : 1 }}>→</button>
            <button type="button" aria-label={`Remover foto ${i + 1}`} onClick={() => onMudar(f => f.filter(x => x !== foto))} style={{ ...btnDanger, flex: 1 }}>✕</button>
          </div>
        </div>
      ))}
    </div>
    <label style={labelStyle} htmlFor="novas-fotos">Adicionar fotos</label>
    <input id="novas-fotos" type="file" accept="image/*" multiple disabled={enviando} onChange={onEnviar} style={{ fontSize: '13px' }} />
    {enviando && <p role="status" style={{ fontSize: '13px', color: colors.purple[600], marginTop: '6px' }}>Enviando fotos…</p>}
  </section>
);

/* Tela que edita o conteúdo da página de um buquê */
const PaginaBuque = ({ buque, onSaved, onCancel }) => {
  const [nome, setNome] = useState(buque.name);
  const [descricao, setDescricao] = useState(buque.description);
  const [fotos, setFotos] = useState(() => [...new Set([buque.image, ...buque.images].filter(Boolean))]);
  const [opcoes, setOpcoes] = useState(() => paraFormulario(buque.options));
  const [enviando, setEnviando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  const conteudo = JSON.stringify([nome, descricao, fotos, opcoes]);
  const [original] = useState(conteudo);

  const enviarFotos = async (e) => {
    const campo = e.target;
    const arquivos = [...campo.files];
    setErro('');
    setEnviando(true);
    try {
      for (const arquivo of arquivos) {
        const url = await uploadImage(arquivo, 'products');
        setFotos(f => [...f, url]);
      }
    } catch (err) {
      setErro('Erro ao enviar foto: ' + err.message);
    } finally {
      campo.value = '';
      setEnviando(false);
    }
  };

  const salvar = async (e) => {
    e.preventDefault();
    const problema = !nome.trim() ? 'Preencha o título.' : problemaNasOpcoes(opcoes);
    setErro(problema);
    if (problema) return;
    setSalvando(true);
    try {
      await saveProductPage(buque.id, {
        name: nome.trim(), description: descricao.trim(), photos: fotos, options: paraSalvar(opcoes),
      });
      onSaved();
    } catch (err) {
      setErro('Erro ao salvar: ' + err.message);
      setSalvando(false);
    }
  };

  const cancelar = () => {
    if (conteudo === original || confirm('Sair sem salvar as alterações?')) onCancel();
  };

  const ocupado = salvando || enviando;
  return (
    <form onSubmit={salvar} style={{ display: 'grid', gap: '18px', maxWidth: '760px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 800, color: colors.purple[800] }}>Página do buquê</h2>
        {buque.active
          ? <a href={linkDoBuque(buque)} target="_blank" rel="noopener noreferrer" style={btnGhost}>Ver página no site</a>
          : <span style={{ fontSize: '13px', color: colors.gray[600] }}>Buquê inativo: a página não aparece no site.</span>}
      </div>

      <section style={secao}>
        <h3 style={tituloSecao}>Título e descrição</h3>
        <label style={labelStyle} htmlFor="pagina-titulo">Título</label>
        <input id="pagina-titulo" value={nome} onChange={e => setNome(e.target.value)} style={inputStyle} />
        <label style={labelStyle} htmlFor="pagina-descricao">Descrição</label>
        <textarea
          id="pagina-descricao" value={descricao} onChange={e => setDescricao(e.target.value)} rows={6}
          placeholder="Ex.: tamanho, quantidade de flores, o que acompanha, prazo de produção…"
          style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.5 }}
        />
      </section>

      <Fotos fotos={fotos} onMudar={setFotos} enviando={enviando} onEnviar={enviarFotos} />

      <section style={secao}>
        <h3 style={tituloSecao}>Personalização</h3>
        <p style={ajuda}>O que o cliente pode escolher neste buquê. As escolhas vão na mensagem do WhatsApp e os valores extras entram no total.</p>
        <EditorOpcoes opcoes={opcoes} onMudar={setOpcoes} />
      </section>

      {erro && <div role="alert" style={{ ...avisoErro, marginBottom: 0 }}>{erro}</div>}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button type="submit" disabled={ocupado} style={{ ...btnPrimary, opacity: ocupado ? 0.7 : 1 }}>{salvando ? 'Salvando…' : 'Salvar página'}</button>
        <button type="button" onClick={cancelar} style={btnGhost}>Cancelar</button>
      </div>
    </form>
  );
};

export default PaginaBuque;
