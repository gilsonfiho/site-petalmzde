import { colors, gradients } from '../../styles/theme';

export const labelStyle = { display: 'block', fontSize: '13px', fontWeight: 600, color: colors.gray[700], margin: '10px 0 4px' };
export const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: '8px', border: `1px solid ${colors.purple[200]}`, fontSize: '16px', fontFamily: 'inherit', boxSizing: 'border-box', background: 'white' }; // menos de 16px faz o iPhone dar zoom ao tocar
export const btnPrimary = { background: gradients.button, color: 'white', border: 'none', fontWeight: 700, fontSize: '14px', padding: '10px 18px', borderRadius: '9px', cursor: 'pointer', fontFamily: 'inherit' };
export const btnGhost = { background: colors.purple[100], color: colors.purple[700], border: 'none', fontWeight: 600, fontSize: '13px', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontFamily: 'inherit' };
export const btnSmall = { background: colors.purple[100], color: colors.purple[700], border: 'none', fontWeight: 600, fontSize: '13px', padding: '7px 12px', borderRadius: '7px', cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0 };
export const btnDanger = { background: '#FDE8E8', color: '#D32F2F', border: 'none', fontWeight: 600, fontSize: '13px', padding: '7px 12px', borderRadius: '7px', cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0 };
export const cardForm = { background: 'white', borderRadius: '14px', padding: '24px', boxShadow: '0 4px 20px rgba(91,61,143,0.10)', maxWidth: '520px' };
export const avisoErro = { display: 'flex', alignItems: 'center', gap: '12px', background: '#FDE8E8', color: '#B3261E', borderRadius: '12px', padding: '12px 14px', marginBottom: '18px', fontSize: '14px', lineHeight: 1.5 };
export const rowCard = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', background: 'white', borderRadius: '12px', padding: '10px 14px', boxShadow: '0 2px 10px rgba(91,61,143,0.07)' };
/* No celular não cabe tudo em uma linha, e os botões descem para baixo do texto */
export const rowTexto = { flex: '999 1 180px', minWidth: 0, overflowWrap: 'anywhere' };
export const rowAcoes = { display: 'grid', gridAutoFlow: 'column', gap: '8px', flex: '1 1 auto' };
export const thumb = { width: '54px', height: '72px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0, background: colors.lavender[200] };
export const badgeOff = { display: 'inline-block', marginTop: '4px', fontSize: '11px', fontWeight: 700, color: '#9E9E9E', background: '#EEE', padding: '2px 8px', borderRadius: '6px' };
export const tabActive = { background: gradients.button, color: 'white', border: 'none', fontWeight: 700, fontSize: '14px', padding: '9px 18px', borderRadius: '9px', cursor: 'pointer', fontFamily: 'inherit' };
export const tabInactive = { background: 'white', color: colors.purple[600], border: `1px solid ${colors.purple[200]}`, fontWeight: 600, fontSize: '14px', padding: '9px 18px', borderRadius: '9px', cursor: 'pointer', fontFamily: 'inherit' };
