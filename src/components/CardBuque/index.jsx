import { Link } from 'react-router-dom';
import { colors } from '../../styles/theme';
import { formatBRL, discountPercent } from '../../lib/catalog';
import { linkDoBuque } from '../../lib/linkBuque';

/* Card do catálogo. Abre a página do buquê. */
const CardBuque = ({ product, isMobile }) => {
  const { name, image, price, oldPrice } = product;
  const off = discountPercent(price, oldPrice);
  return (
    <Link
      to={linkDoBuque(product)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        textDecoration: 'none',
        transition: 'transform 0.25s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        const img = e.currentTarget.querySelector('img');
        if (img) img.style.transform = 'scale(1.05)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        const img = e.currentTarget.querySelector('img');
        if (img) img.style.transform = 'scale(1)';
      }}
    >
      <div style={{ position: 'relative', width: '100%', aspectRatio: '3 / 4', overflow: 'hidden', background: colors.lavender[200] }}>
        <img src={image} alt={name} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s' }} />
        {off > 0 && (
          <span style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            background: '#2E9E4F',
            color: 'white',
            fontSize: isMobile ? '11px' : '12px',
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          }}>
            {off}% OFF
          </span>
        )}
      </div>
      <div style={{ padding: isMobile ? '10px 4px 0' : '12px 4px 0', textAlign: 'center' }}>
        <p style={{
          fontSize: isMobile ? '13px' : '15px',
          fontWeight: 600,
          color: colors.gray[800],
          lineHeight: 1.35,
          margin: '0 0 6px',
          minHeight: isMobile ? '36px' : '42px',
        }}>
          {name}
        </p>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: isMobile ? '16px' : '18px', fontWeight: 800, color: colors.purple[700] }}>
            {formatBRL(price)}
          </span>
          {oldPrice && (
            <span style={{ fontSize: isMobile ? '12px' : '13px', color: colors.gray[400], textDecoration: 'line-through' }}>
              {formatBRL(oldPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default CardBuque;
