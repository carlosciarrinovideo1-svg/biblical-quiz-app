import { useState, useEffect, useCallback } from 'react';

export interface QuizResult {
  category: string;
  score: number;
  total: number;
  percentage: number;
  date: string;
}

export interface CategoryStats {
  quizzesCompleted: number;
  totalScore: number;
  totalPossible: number;
  averagePercentage: number;
}

export interface UserStats {
  totalQuizzesCompleted: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  totalIncorrectAnswers: number;
  overallAveragePercentage: number;
  categoryStats: Record<string, CategoryStats>;
  quizHistory: QuizResult[];
  achievements: string[];
  streakDays: number;
  lastPlayedDate: string;
}

const STORAGE_KEY = 'bible_quiz_user_stats';

const defaultStats: UserStats = {
  totalQuizzesCompleted: 0,
  totalQuestionsAnswered: 0,
  totalCorrectAnswers: 0,
  totalIncorrectAnswers: 0,
  overallAveragePercentage: 0,
  categoryStats: {},
  quizHistory: [],
  achievements: [],
  streakDays: 0,
  lastPlayedDate: '',
};

export const useUserStats = () => {
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultStats;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  }, [stats]);

  const recordQuizResult = useCallback((category: string, score: number, total: number) => {
    const percentage = Math.round((score / total) * 100);
    const today = new Date().toISOString().split('T')[0];

    setStats(prev => {
      const categoryStats = prev.categoryStats[category] || {
        quizzesCompleted: 0,
        totalScore: 0,
        totalPossible: 0,
        averagePercentage: 0,
      };

      const newCategoryStats = {
        ...categoryStats,
        quizzesCompleted: categoryStats.quizzesCompleted + 1,
        totalScore: categoryStats.totalScore + score,
        totalPossible: categoryStats.totalPossible + total,
        averagePercentage: Math.round(
          ((categoryStats.totalScore + score) / (categoryStats.totalPossible + total)) * 100
        ),
      };

      const newQuizHistory = [
        ...prev.quizHistory,
        { category, score, total, percentage, date: today },
      ].slice(-50);

      const newTotalCorrect = prev.totalCorrectAnswers + Math.round(score / 5);
      const newTotalQuestions = prev.totalQuestionsAnswered + Math.round(total / 5);

      const isNewDay = prev.lastPlayedDate !== today;
      const isConsecutiveDay = prev.lastPlayedDate === new Date(Date.now() - 86400000).toISOString().split('T')[0];

      return {
        ...prev,
        totalQuizzesCompleted: prev.totalQuizzesCompleted + 1,
        totalQuestionsAnswered: newTotalQuestions,
        totalCorrectAnswers: newTotalCorrect,
        totalIncorrectAnswers: newTotalQuestions - newTotalCorrect,
        overallAveragePercentage: Math.round((newTotalCorrect / newTotalQuestions) * 100) || 0,
        categoryStats: {
          ...prev.categoryStats,
          [category]: newCategoryStats,
        },
        quizHistory: newQuizHistory,
        streakDays: isNewDay ? (isConsecutiveDay ? prev.streakDays + 1 : 1) : prev.streakDays,
        lastPlayedDate: today,
      };
    });
  }, []);

  const getStrongestCategory = useCallback(() => {
    const entries = Object.entries(stats.categoryStats);
    if (entries.length === 0) return null;
    return entries.reduce((best, current) => 
      current[1].averagePercentage > best[1].averagePercentage ? current : best
    )[0];
  }, [stats.categoryStats]);

  const getWeakestCategory = useCallback(() => {
    const entries = Object.entries(stats.categoryStats);
    if (entries.length === 0) return null;
    return entries.reduce((worst, current) => 
      current[1].averagePercentage < worst[1].averagePercentage ? current : worst
    )[0];
  }, [stats.categoryStats]);

  return {
    stats,
    recordQuizResult,
    getStrongestCategory,
    getWeakestCategory,
  };
};
