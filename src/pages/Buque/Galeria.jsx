import { useState } from 'react';
import { colors } from '../../styles/theme';

const Galeria = ({ nome, fotos }) => {
  const [atual, setAtual] = useState(0);

  return (
    <div>
      <div style={{ width: '100%', aspectRatio: '3 / 4', borderRadius: '18px', overflow: 'hidden', background: colors.lavender[200] }}>
        {fotos.length > 0 && (
          <img
            src={fotos[atual]}
            alt={fotos.length > 1 ? `${nome}, foto ${atual + 1} de ${fotos.length}` : nome}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </div>
      {fotos.length > 1 && (
        <div style={{ display: 'flex', gap: '10px', marginTop: '12px', overflowX: 'auto', padding: '3px' }}>
          {fotos.map((foto, i) => (
            <button
              key={foto + i}
              type="button"
              aria-label={`Ver foto ${i + 1}`}
              aria-pressed={i === atual}
              onClick={() => setAtual(i)}
              style={{
                width: '66px', height: '88px', flexShrink: 0, padding: 0, borderRadius: '10px', overflow: 'hidden', cursor: 'pointer',
                border: `3px solid ${i === atual ? colors.purple[600] : 'transparent'}`, background: colors.lavender[200],
              }}
            >
              <img src={foto} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Galeria;
