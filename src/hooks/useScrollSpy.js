import { useEffect, useState } from 'react';

/**
 * Ekranda o an okunan bölümün id'sini döndürür.
 * @param {string[]} ids    izlenecek bölüm id'leri (sayfa sırasıyla)
 * @param {number}   offset sabit başlık yüksekliği (px)
 */
export const useScrollSpy = (ids, offset = 140) => {
  const [activeId, setActiveId] = useState(ids[0] ?? null);
  const key = ids.join('|');

  useEffect(() => {
    if (!ids.length) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveId(ids.at(-1));
        return;
      }
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - offset <= 0) current = id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, offset]);

  return activeId;
};
