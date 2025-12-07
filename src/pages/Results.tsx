import { useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Home, RotateCcw, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useUserStats } from "@/hooks/useUserStats";
import { fireConfetti, fireGoldConfetti } from "@/lib/confetti";

const Results = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { recordQuizResult } = useUserStats();

  const score = parseInt(searchParams.get("score") || "0");
  const total = parseInt(searchParams.get("total") || "0");
  const category = searchParams.get("category") || "";
  const quizType = searchParams.get("type") || "thematic";

  const [hasRecorded, setHasRecorded] = useState(false);

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  useEffect(() => {
    if (!hasRecorded && category) {
      recordQuizResult(category, score, total);
      setHasRecorded(true);

      if (percentage >= 80) {
        fireGoldConfetti();
      } else if (percentage >= 50) {
        fireConfetti();
      }
    }
  }, [hasRecorded, category, score, total, percentage, recordQuizResult]);

  const getMessage = () => {
    if (percentage >= 90) return t('results.messages.excellent');
    if (percentage >= 70) return t('results.messages.great');
    if (percentage >= 50) return t('results.messages.good');
    return t('results.messages.keepGoing');
  };

  const getStars = () => {
    if (percentage >= 90) return 5;
    if (percentage >= 75) return 4;
    if (percentage >= 60) return 3;
    if (percentage >= 40) return 2;
    return 1;
  };

  const handleRetry = () => {
    if (quizType === "fullBible") {
      navigate(`/quiz?type=fullBible`);
    } else if (quizType === "random") {
      navigate(`/quiz?type=random`);
    } else {
      navigate(`/quiz?category=${encodeURIComponent(category)}&type=thematic`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 flex items-center justify-center">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>

      <div className="container mx-auto px-4 py-8 max-w-lg">
        <div className="bg-card rounded-3xl p-8 border shadow-xl animate-scale-in text-center">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground mb-4">
              <Trophy className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {t('results.completed')}
            </h1>
            <p className="text-muted-foreground">{category}</p>
          </div>

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-8 h-8 ${
                  i < getStars()
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          {/* Score */}
          <div className="mb-6">
            <div className="text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              {score}
            </div>
            <div className="text-muted-foreground">
              {t('results.yourScore')}: {score} / {total} ({percentage}%)
            </div>
          </div>

          {/* Message */}
          <div className="mb-8 p-4 bg-secondary/50 rounded-xl">
            <p className="text-foreground font-medium">{getMessage()}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <Button
              onClick={handleRetry}
              className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
            >
              <RotateCcw className="w-4 h-4" />
              {t('results.retry')}
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="w-full gap-2"
            >
              <Home className="w-4 h-4" />
              {t('results.mainMenu')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
