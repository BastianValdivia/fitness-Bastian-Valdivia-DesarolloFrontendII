import { useEffect, useState } from 'react';
import { NOTICE_DURATION_MS } from '../config/appConfig';

// Aviso temporal: se muestra con showNotice(texto) y se borra solo después de unos segundos.
export function useNotice() {
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) {
      return undefined;
    }
    const timer = setTimeout(() => setNotice(''), NOTICE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [notice]);

  return [notice, setNotice];
}
