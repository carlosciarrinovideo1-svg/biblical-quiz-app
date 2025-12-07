import { useState, useEffect } from 'react';
import { getDailyVerse, DailyVerse } from '@/data/dailyVerses';

export const useDailyVerse = () => {
  const [dailyVerse, setDailyVerse] = useState<DailyVerse | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('daily_verse_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    setDailyVerse(getDailyVerse());
  }, []);

  useEffect(() => {
    localStorage.setItem('daily_verse_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = dailyVerse ? favorites.includes(dailyVerse.reference) : false;

  const toggleFavorite = (verseText: string) => {
    if (!dailyVerse) return;
    
    setFavorites(prev => {
      if (prev.includes(dailyVerse.reference)) {
        return prev.filter(ref => ref !== dailyVerse.reference);
      }
      return [...prev, dailyVerse.reference];
    });
  };

  return {
    dailyVerse,
    isFavorite,
    toggleFavorite,
    favorites,
  };
};
