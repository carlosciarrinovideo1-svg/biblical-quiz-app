import { useState, useEffect, useCallback } from 'react';

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  quizzesCompleted: number;
  level: number;
  isCurrentUser?: boolean;
}

const STORAGE_KEY = 'bible_quiz_leaderboard';
const USER_NAME_KEY = 'bible_quiz_user_name';

const generateInitialLeaderboard = (): LeaderboardEntry[] => {
  const names = [
    'Davide', 'Maria', 'Giuseppe', 'Sara', 'Paolo', 'Anna', 'Pietro', 'Marta',
    'Giovanni', 'Elisabetta', 'Luca', 'Rebecca', 'Marco', 'Rachele', 'Matteo'
  ];
  
  return names.map((name, index) => ({
    id: `bot_${index}`,
    name,
    score: Math.floor(Math.random() * 5000) + 1000,
    quizzesCompleted: Math.floor(Math.random() * 50) + 10,
    level: Math.floor(Math.random() * 8) + 1,
  })).sort((a, b) => b.score - a.score);
};

export const useLeaderboard = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    return generateInitialLeaderboard();
  });

  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem(USER_NAME_KEY) || '';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leaderboard));
  }, [leaderboard]);

  useEffect(() => {
    if (userName) {
      localStorage.setItem(USER_NAME_KEY, userName);
    }
  }, [userName]);

  const updateUserScore = useCallback((score: number, quizzesCompleted: number, level: number) => {
    if (!userName) return;

    setLeaderboard(prev => {
      const existingIndex = prev.findIndex(entry => entry.isCurrentUser);
      const newEntry: LeaderboardEntry = {
        id: 'current_user',
        name: userName,
        score,
        quizzesCompleted,
        level,
        isCurrentUser: true,
      };

      let updated: LeaderboardEntry[];
      if (existingIndex >= 0) {
        updated = [...prev];
        updated[existingIndex] = newEntry;
      } else {
        updated = [...prev, newEntry];
      }

      return updated.sort((a, b) => b.score - a.score);
    });
  }, [userName]);

  const getUserRank = useCallback(() => {
    const index = leaderboard.findIndex(entry => entry.isCurrentUser);
    return index >= 0 ? index + 1 : null;
  }, [leaderboard]);

  const setUserNameAndUpdate = useCallback((name: string) => {
    setUserName(name);
  }, []);

  return {
    leaderboard,
    userName,
    setUserName: setUserNameAndUpdate,
    updateUserScore,
    getUserRank,
  };
};
