import { useNavigate } from "react-router-dom";
import CategoryCard from "@/components/CategoryCard";
import DailyVerseCard from "@/components/DailyVerseCard";
import DailyChallengesCard from "@/components/DailyChallengesCard";
import LeaderboardCard from "@/components/LeaderboardCard";
import LevelDisplay from "@/components/LevelDisplay";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import ShareButton from "@/components/ShareButton";
import { categories, questions } from "@/data/questions";
import { Book, Sparkles, BookOpen, Shuffle, BarChart3, GraduationCap, ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { useUserStats } from "@/hooks/useUserStats";
import { useUserLevel } from "@/hooks/useUserLevel";
import { useDailyChallenges } from "@/hooks/useDailyChallenges";
import { useLeaderboard } from "@/hooks/useLeaderboard";

const Index = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { stats } = useUserStats();
  const levelInfo = useUserLevel(stats);
  const { challenges, claimReward, getTimeUntilRefresh } = useDailyChallenges();
  const { leaderboard, userName, setUserName, updateUserScore, getUserRank } = useLeaderboard();

  const handleCategoryClick = (categoryName: string) => {
    navigate(`/quiz?category=${encodeURIComponent(categoryName)}&type=thematic`);
  };

  const handleQuizTypeSelect = (type: "fullBible" | "random") => {
    navigate(`/quiz?type=${type}`);
  };

  const handleXpGained = (xp: number) => {
    if (userName) {
      const newScore = (stats.totalCorrectAnswers * 5) + xp;
      updateUserScore(newScore, stats.totalQuizzesCompleted, levelInfo.level);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <ShareButton />
          <ThemeToggle />
          <LanguageSwitcher />
        </div>

        <header className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground mb-6 shadow-lg">
            <Book className="w-10 h-10" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-slide-up">
            {t('app.title')}
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t('app.subtitle')}
          </p>

          <div className="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>30s {t('home.features.timer')}</span>
            <span>•</span>
            <span>{t('scoring.correct')} / {t('scoring.incorrect')}</span>
            <span>•</span>
            <span>{t('home.features.adaptive')}</span>
          </div>
        </header>

        <main className="max-w-6xl mx-auto">
          {/* Daily Verse and Challenges Row */}
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <div className="animate-fade-in">
              <DailyVerseCard />
            </div>
            <div className="animate-fade-in">
              <DailyChallengesCard
                challenges={challenges}
                onClaimReward={claimReward}
                timeUntilRefresh={getTimeUntilRefresh()}
                onXpGained={handleXpGained}
              />
            </div>
          </div>

          {/* Level and Leaderboard Row */}
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            {stats.totalQuizzesCompleted > 0 && (
              <div className="animate-fade-in">
                <LevelDisplay levelInfo={levelInfo} />
              </div>
            )}
            <div className="animate-fade-in">
              <LeaderboardCard
                leaderboard={leaderboard}
                userName={userName}
                onSetUserName={setUserName}
                userRank={getUserRank()}
              />
            </div>
          </div>

          {/* Stats Button */}
          {stats.totalQuizzesCompleted > 0 && (
            <div className="mb-8 flex justify-center">
              <Button
                onClick={() => navigate("/dashboard")}
                variant="outline"
                className="gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                {t('stats.yourProgress')}
              </Button>
            </div>
          )}

          {/* Special Quiz Types */}
          <div className="mb-12 space-y-6">
            <h2 className="text-2xl font-bold text-center text-foreground">
              {t('quizTypes.specialQuizzes')}
            </h2>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col items-center gap-3 bg-gradient-to-br from-primary/10 to-accent/10 hover:from-primary/20 hover:to-accent/20 border-primary/30"
                onClick={() => handleQuizTypeSelect("fullBible")}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">{t('quizTypes.fullBible.title')}</div>
                  <div className="text-sm text-muted-foreground">{t('quizTypes.fullBible.description')}</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col items-center gap-3 bg-gradient-to-br from-accent/10 to-secondary/10 hover:from-accent/20 hover:to-secondary/20 border-accent/30"
                onClick={() => handleQuizTypeSelect("random")}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-primary-foreground">
                  <Shuffle className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">{t('quizTypes.random.title')}</div>
                  <div className="text-sm text-muted-foreground">{t('quizTypes.random.description')}</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col items-center gap-3 bg-gradient-to-br from-success/10 to-primary/10 hover:from-success/20 hover:to-primary/20 border-success/30"
                onClick={() => navigate(`/quiz?type=study`)}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-success to-primary flex items-center justify-center text-primary-foreground">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">{t('quizTypes.study.title', { defaultValue: 'Modalità Studio' })}</div>
                  <div className="text-sm text-muted-foreground">{t('quizTypes.study.description', { defaultValue: 'Impara con spiegazioni' })}</div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="h-auto p-6 flex flex-col items-center gap-3 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 hover:from-blue-500/20 hover:to-indigo-500/20 border-blue-500/30"
                onClick={() => window.open('https://www.bible.com', '_blank')}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                  <ExternalLink className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">{t('quizTypes.readBible.title', { defaultValue: 'Leggi la Bibbia' })}</div>
                  <div className="text-sm text-muted-foreground">{t('quizTypes.readBible.description', { defaultValue: 'Apri Bible.com' })}</div>
                </div>
              </Button>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-center mb-8 text-foreground">
            {t('quizTypes.thematic.title')}
          </h2>
          <p className="text-center text-muted-foreground mb-8">
            {t('quizTypes.thematic.description')}
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <div
                key={category.id}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <CategoryCard
                  name={category.name}
                  description={category.description}
                  icon={category.icon}
                  color={category.color}
                  onClick={() => handleCategoryClick(category.name)}
                />
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-4 bg-card px-8 py-4 rounded-2xl border shadow-md">
              <div className="text-left">
                <div className="text-3xl font-bold text-primary">{questions.length}</div>
                <div className="text-sm text-muted-foreground">{t('stats.totalQuestions')}</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-left">
                <div className="text-3xl font-bold text-accent">{categories.length}</div>
                <div className="text-sm text-muted-foreground">{t('stats.categories')}</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-left">
                <div className="text-3xl font-bold text-success">3</div>
                <div className="text-sm text-muted-foreground">{t('stats.difficultyLevels')}</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
