import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trophy, Target, Flame, BookOpen } from "lucide-react";
import { useUserStats } from "@/hooks/useUserStats";
import { useUserLevel } from "@/hooks/useUserLevel";
import LevelDisplay from "@/components/LevelDisplay";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { stats, getStrongestCategory, getWeakestCategory } = useUserStats();
  const levelInfo = useUserLevel(stats);

  const strongestCategory = getStrongestCategory();
  const weakestCategory = getWeakestCategory();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <div className="absolute top-4 right-4">
          <LanguageSwitcher />
        </div>

        <header className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4 gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('common.back')}
          </Button>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t('dashboard.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('dashboard.subtitle')}
          </p>
        </header>

        <main className="max-w-4xl mx-auto space-y-6">
          {/* Level Display */}
          <LevelDisplay levelInfo={levelInfo} />

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {t('stats.quizzesCompleted')}
                </CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalQuizzesCompleted}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {t('stats.correctAnswers')}
                </CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalCorrectAnswers}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {t('stats.accuracy')}
                </CardTitle>
                <Trophy className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.overallAveragePercentage}%</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {t('stats.streak')}
                </CardTitle>
                <Flame className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.streakDays} 🔥</div>
              </CardContent>
            </Card>
          </div>

          {/* Category Stats */}
          {Object.keys(stats.categoryStats).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>{t('stats.categories')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(stats.categoryStats).map(([category, catStats]) => (
                  <div key={category} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{category}</span>
                      <span className="text-muted-foreground">
                        {catStats.averagePercentage}% ({catStats.quizzesCompleted} quiz)
                      </span>
                    </div>
                    <Progress value={catStats.averagePercentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Insights */}
          {(strongestCategory || weakestCategory) && (
            <div className="grid gap-4 md:grid-cols-2">
              {strongestCategory && (
                <Card className="border-success/30 bg-success/5">
                  <CardHeader>
                    <CardTitle className="text-success text-sm">💪 Categoria più forte</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-bold">{strongestCategory}</p>
                    <p className="text-sm text-muted-foreground">
                      {stats.categoryStats[strongestCategory]?.averagePercentage}% di precisione
                    </p>
                  </CardContent>
                </Card>
              )}

              {weakestCategory && weakestCategory !== strongestCategory && (
                <Card className="border-warning/30 bg-warning/5">
                  <CardHeader>
                    <CardTitle className="text-warning text-sm">📚 Da migliorare</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-bold">{weakestCategory}</p>
                    <p className="text-sm text-muted-foreground">
                      {stats.categoryStats[weakestCategory]?.averagePercentage}% di precisione
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
