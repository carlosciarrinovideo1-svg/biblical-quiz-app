import { useTranslation } from 'react-i18next';
import { useDailyVerse } from '@/hooks/useDailyVerse';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, BookOpen, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const DailyVerseCard = () => {
  const { t, i18n } = useTranslation();
  const { dailyVerse, isFavorite, toggleFavorite } = useDailyVerse();

  if (!dailyVerse) return null;

  const currentLang = i18n.language as 'it' | 'en';
  const verseText = dailyVerse.text[currentLang] || dailyVerse.text.it;

  const handleToggleFavorite = () => {
    toggleFavorite(verseText);

    if (!isFavorite) {
      toast.success(t('dailyVerse.savedToFavorites'));
    } else {
      toast.info(t('dailyVerse.removedFromFavorites'));
    }
  };

  return (
    <Card className="bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 border-primary/20 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <h3 className="font-bold text-foreground">{t('dailyVerse.title')}</h3>
        </div>

        <blockquote className="text-foreground italic mb-4 leading-relaxed">
          "{verseText}"
        </blockquote>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="w-4 h-4" />
            <span className="font-medium">{dailyVerse.reference}</span>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleToggleFavorite}
            className={isFavorite ? "text-red-500 hover:text-red-600" : "text-muted-foreground hover:text-red-500"}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DailyVerseCard;
