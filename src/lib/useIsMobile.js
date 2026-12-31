import { useEffect, useState } from 'react';

const telaPequena = () => window.innerWidth < 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(telaPequena);
  useEffect(() => {
    const onResize = () => setIsMobile(telaPequena());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return isMobile;
}
