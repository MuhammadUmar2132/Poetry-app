import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Poem, poems as allPoems } from '../data/poems';

interface FavoritesContextValue {
  favoriteIds: Set<string>;
  favorites: Poem[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set(['p1', 'p2', 'p3', 'p4']));

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const isFavorite = useCallback((id: string) => favoriteIds.has(id), [favoriteIds]);

  const favorites = useMemo(
    () => allPoems.filter((p) => favoriteIds.has(p.id)),
    [favoriteIds]
  );

  const value = useMemo(
    () => ({ favoriteIds, favorites, isFavorite, toggleFavorite }),
    [favoriteIds, favorites, isFavorite, toggleFavorite]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
