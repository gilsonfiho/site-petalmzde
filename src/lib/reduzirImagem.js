const LADO_MAXIMO = 1200;
const QUALIDADE = 0.82;

const paraBlob = (canvas, tipo) =>
  new Promise((resolve) => canvas.toBlob(resolve, tipo, QUALIDADE));

/* Reduz e comprime a foto no navegador antes do upload.
   Fotos JPEG continuam JPEG; as demais viram WebP para manter a transparência. */
export async function reduzirImagem(file) {
  if (file.type === 'image/svg+xml' || file.type === 'image/gif') return file;

  let bitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error('não foi possível ler esta foto. Use um arquivo JPG, PNG ou WebP.');
  }

  const escala = Math.min(1, LADO_MAXIMO / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * escala);
  canvas.height = Math.round(bitmap.height * escala);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // Navegadores que não geram WebP devolvem PNG, que também mantém a transparência
  const blob = await paraBlob(canvas, file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp');
  if (!blob || (escala === 1 && blob.size >= file.size)) return file;

  const ext = { 'image/jpeg': 'jpeg', 'image/webp': 'webp', 'image/png': 'png' }[blob.type];
  return new File([blob], `${file.name.replace(/\.[^.]+$/, '')}.${ext}`, { type: blob.type });
}
