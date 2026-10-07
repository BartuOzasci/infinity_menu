import { useEffect, useState } from 'react';

const read = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};

/** useState + localStorage. Depolama erişilemezse sessizce normal state gibi çalışır. */
export const usePersistentState = (key, initialValue) => {
  const [value, setValue] = useState(() =>
    read(key, typeof initialValue === 'function' ? initialValue() : initialValue),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* özel sekme vb. — yoksay */
    }
  }, [key, value]);

  return [value, setValue];
};
