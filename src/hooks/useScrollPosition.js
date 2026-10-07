import { useEffect, useState } from 'react';

/** Sayfa belirli bir eşiğin altına kaydırıldı mı? (başlık gölgesi, yukarı çık butonu vb.) */
export const useScrolledPast = (threshold = 0) => {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return past;
};
