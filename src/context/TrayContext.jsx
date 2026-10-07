import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { usePersistentState } from '../hooks/usePersistentState';
import { itemIndex } from '../utils/menuIndex';
import { sumEntries } from '../utils/price';

/**
 * "Seçimlerim" listesi — müşterinin kasada göstereceği ürün listesi.
 * Depoda yalnızca { itemId, optionId, qty } tutulur; fiyatlar her zaman güncel menu.js'den okunur.
 */
const TrayContext = createContext(null);

const entryKey = (itemId, optionId) => `${itemId}:${optionId}`;

const resolvePrice = (item, optionId) =>
  optionId === 'base' ? item.price : item.variants?.find((v) => v.id === optionId)?.price;

export const TrayProvider = ({ children }) => {
  const [stored, setStored] = usePersistentState('infinity.tray', []);
  const [isOpen, setOpen] = useState(false);

  const entries = useMemo(
    () =>
      stored
        .map(({ itemId, optionId, qty }) => {
          const item = itemIndex.get(itemId)?.item;
          const price = item ? resolvePrice(item, optionId) : undefined;
          if (price === undefined) return null; // menüden kaldırılmış ürün
          const option = item.variants?.find((v) => v.id === optionId) ?? null;
          return { key: entryKey(itemId, optionId), item, option, price, qty };
        })
        .filter(Boolean),
    [stored],
  );

  const update = useCallback(
    (key, change) =>
      setStored((list) =>
        list
          .map((entry) => (entryKey(entry.itemId, entry.optionId) === key ? { ...entry, qty: entry.qty + change } : entry))
          .filter((entry) => entry.qty > 0),
      ),
    [setStored],
  );

  const add = useCallback(
    (itemId, optionId = 'base') =>
      setStored((list) => {
        const exists = list.some((e) => e.itemId === itemId && e.optionId === optionId);
        return exists
          ? list.map((e) => (e.itemId === itemId && e.optionId === optionId ? { ...e, qty: e.qty + 1 } : e))
          : [...list, { itemId, optionId, qty: 1 }];
      }),
    [setStored],
  );

  const value = useMemo(() => {
    const count = entries.reduce((sum, e) => sum + e.qty, 0);
    return {
      entries,
      count,
      total: sumEntries(entries),
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add,
      increment: (key) => update(key, 1),
      decrement: (key) => update(key, -1),
      clear: () => setStored([]),
      qtyOf: (itemId) => entries.filter((e) => e.item.id === itemId).reduce((sum, e) => sum + e.qty, 0),
    };
  }, [entries, isOpen, add, update, setStored]);

  return <TrayContext.Provider value={value}>{children}</TrayContext.Provider>;
};

export const useTray = () => {
  const context = useContext(TrayContext);
  if (!context) throw new Error('useTray must be used inside <TrayProvider>');
  return context;
};
