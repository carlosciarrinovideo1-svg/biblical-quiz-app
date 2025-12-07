import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Trophy, Star, Target, Flame, Check, Clock } from "lucide-react";
import { DailyChallenge } from "@/hooks/useDailyChallenges";
import { toast } from "sonner";

interface DailyChallengesCardProps {
  challenges: DailyChallenge[];
  onClaimReward: (challengeId: string) => number;
  timeUntilRefresh: string;
  onXpGained?: (xp: number) => void;
}

const getChallengeIcon = (type: DailyChallenge['type']) => {
  switch (type) {
    case 'completeQuiz':
      return <Target className="w-5 h-5" />;
    case 'perfectScore':
      return <Star className="w-5 h-5" />;
    case 'threeQuizzes':
      return <Trophy className="w-5 h-5" />;
    case 'hardQuestion':
      return <Flame className="w-5 h-5" />;
    case 'streakDay':
      return <Flame className="w-5 h-5" />;
    default:
      return <Target className="w-5 h-5" />;
  }
};

const DailyChallengesCard = ({ challenges, onClaimReward, timeUntilRefresh, onXpGained }: DailyChallengesCardProps) => {
  const { t } = useTranslation();

  const handleClaim = (challengeId: string) => {
    const xp = onClaimReward(challengeId);
    if (xp > 0) {
      toast.success(`+${xp} XP!`, {
        description: t('dailyChallenges.completed'),
      });
      onXpGained?.(xp);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Trophy className="w-5 h-5 text-primary" />
            {t('dailyChallenges.title')}
          </CardTitle>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {timeUntilRefresh}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{t('dailyChallenges.subtitle')}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className={`p-3 rounded-lg border transition-all ${
              challenge.claimed
                ? 'bg-success/10 border-success/30'
                : challenge.completed
                ? 'bg-primary/10 border-primary/30'
                : 'bg-card border-border'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-full ${
                  challenge.claimed
                    ? 'bg-success/20 text-success'
                    : challenge.completed
                    ? 'bg-primary/20 text-primary'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {challenge.claimed ? <Check className="w-4 h-4" /> : getChallengeIcon(challenge.type)}
                </div>
                <span className="text-sm font-medium">
                  {t(`dailyChallenges.challenges.${challenge.type}`)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-primary">+{challenge.xpReward} XP</span>
                {challenge.completed && !challenge.claimed && (
                  <Button
                    size="sm"
                    onClick={() => handleClaim(challenge.id)}
                    className="h-7 px-2 text-xs"
                  >
                    {t('dailyChallenges.claim')}
                  </Button>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Progress
                value={(challenge.current / challenge.target) * 100}
                className="h-2 flex-1"
              />
              <span className="text-xs text-muted-foreground">
                {challenge.current}/{challenge.target}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default DailyChallengesCard;
