import { useState, useEffect, useCallback } from 'react';

export interface DailyChallenge {
  id: string;
  type: 'completeQuiz' | 'perfectScore' | 'threeQuizzes' | 'hardQuestion' | 'streakDay';
  target: number;
  current: number;
  xpReward: number;
  completed: boolean;
  claimed: boolean;
}

interface DailyChallengesState {
  challenges: DailyChallenge[];
  lastRefresh: string;
}

const STORAGE_KEY = 'bible_quiz_daily_challenges';

const generateDailyChallenges = (): DailyChallenge[] => {
  return [
    {
      id: 'challenge_1',
      type: 'completeQuiz',
      target: 1,
      current: 0,
      xpReward: 50,
      completed: false,
      claimed: false,
    },
    {
      id: 'challenge_2',
      type: 'perfectScore',
      target: 1,
      current: 0,
      xpReward: 100,
      completed: false,
      claimed: false,
    },
    {
      id: 'challenge_3',
      type: 'threeQuizzes',
      target: 3,
      current: 0,
      xpReward: 150,
      completed: false,
      claimed: false,
    },
    {
      id: 'challenge_4',
      type: 'hardQuestion',
      target: 1,
      current: 0,
      xpReward: 75,
      completed: false,
      claimed: false,
    },
    {
      id: 'challenge_5',
      type: 'streakDay',
      target: 1,
      current: 0,
      xpReward: 100,
      completed: false,
      claimed: false,
    },
  ];
};

const getToday = () => new Date().toISOString().split('T')[0];

export const useDailyChallenges = () => {
  const [state, setState] = useState<DailyChallengesState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.lastRefresh === getToday()) {
        return parsed;
      }
    }
    return {
      challenges: generateDailyChallenges(),
      lastRefresh: getToday(),
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const today = getToday();
    if (state.lastRefresh !== today) {
      setState({
        challenges: generateDailyChallenges(),
        lastRefresh: today,
      });
    }
  }, [state.lastRefresh]);

  const updateChallengeProgress = useCallback((type: DailyChallenge['type'], increment: number = 1) => {
    setState(prev => ({
      ...prev,
      challenges: prev.challenges.map(challenge => {
        if (challenge.type === type && !challenge.completed) {
          const newCurrent = Math.min(challenge.current + increment, challenge.target);
          return {
            ...challenge,
            current: newCurrent,
            completed: newCurrent >= challenge.target,
          };
        }
        return challenge;
      }),
    }));
  }, []);

  const claimReward = useCallback((challengeId: string): number => {
    let xpReward = 0;
    setState(prev => ({
      ...prev,
      challenges: prev.challenges.map(challenge => {
        if (challenge.id === challengeId && challenge.completed && !challenge.claimed) {
          xpReward = challenge.xpReward;
          return { ...challenge, claimed: true };
        }
        return challenge;
      }),
    }));
    return xpReward;
  }, []);

  const getTimeUntilRefresh = useCallback(() => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    const diff = tomorrow.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  }, []);

  return {
    challenges: state.challenges,
    updateChallengeProgress,
    claimReward,
    getTimeUntilRefresh,
  };
};
