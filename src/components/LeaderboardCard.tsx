import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Trophy, Medal, Award, User } from "lucide-react";
import { LeaderboardEntry } from "@/hooks/useLeaderboard";
import { useState } from "react";

interface LeaderboardCardProps {
  leaderboard: LeaderboardEntry[];
  userName: string;
  onSetUserName: (name: string) => void;
  userRank: number | null;
}

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Trophy className="w-5 h-5 text-yellow-500" />;
    case 2:
      return <Medal className="w-5 h-5 text-gray-400" />;
    case 3:
      return <Award className="w-5 h-5 text-amber-600" />;
    default:
      return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted-foreground">{rank}</span>;
  }
};

const LeaderboardCard = ({ leaderboard, userName, onSetUserName, userRank }: LeaderboardCardProps) => {
  const { t } = useTranslation();
  const [tempName, setTempName] = useState(userName);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempName(e.target.value);
  };

  const handleNameBlur = () => {
    if (tempName.trim()) {
      onSetUserName(tempName.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tempName.trim()) {
      onSetUserName(tempName.trim());
    }
  };

  const topEntries = leaderboard.slice(0, 10);

  return (
    <Card className="bg-gradient-to-br from-accent/5 to-primary/5 border-accent/20">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Trophy className="w-5 h-5 text-accent" />
          {t('leaderboard.title')}
        </CardTitle>
        {!userName && (
          <div className="flex items-center gap-2 mt-2">
            <User className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t('leaderboard.player')}
              value={tempName}
              onChange={handleNameChange}
              onBlur={handleNameBlur}
              onKeyDown={handleKeyDown}
              className="h-8 text-sm"
            />
          </div>
        )}
        {userRank && (
          <p className="text-sm text-muted-foreground">
            {t('leaderboard.you')}: #{userRank}
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-2">
        {topEntries.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            {t('leaderboard.noScores')}
          </p>
        ) : (
          <div className="space-y-1">
            {topEntries.map((entry, index) => (
              <div
                key={entry.id}
                className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                  entry.isCurrentUser
                    ? 'bg-primary/20 border border-primary/30'
                    : index < 3
                    ? 'bg-accent/10'
                    : 'bg-card/50'
                }`}
              >
                <div className="w-8 flex justify-center">
                  {getRankIcon(index + 1)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${entry.isCurrentUser ? 'text-primary' : ''}`}>
                    {entry.name} {entry.isCurrentUser && `(${t('leaderboard.you')})`}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Lv.{entry.level} • {entry.quizzesCompleted} {t('leaderboard.quizzes')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-primary">{entry.score.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">{t('leaderboard.score')}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LeaderboardCard;
