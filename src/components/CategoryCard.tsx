import { Button } from "@/components/ui/button";
import { BookOpen, Scroll, Users, ArrowRight, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

interface CategoryCardProps {
  name: string;
  description: string;
  icon: string;
  color: string;
  onClick: () => void;
}

const CategoryCard = ({ name, description, icon, color, onClick }: CategoryCardProps) => {
  const { t } = useTranslation();

  const getIcon = () => {
    switch (icon) {
      case "scroll":
        return <Scroll className="w-10 h-10" />;
      case "book-open":
        return <BookOpen className="w-10 h-10" />;
      case "users":
        return <Users className="w-10 h-10" />;
      case "sparkles":
        return <Sparkles className="w-10 h-10" />;
      default:
        return <BookOpen className="w-10 h-10" />;
    }
  };

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-card border shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer animate-scale-in"
      onClick={onClick}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

      <div className="relative p-6">
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${color} text-primary-foreground mb-4 group-hover:scale-110 transition-transform duration-300`}>
          {getIcon()}
        </div>

        <h3 className="text-xl font-bold mb-2 text-foreground">{name}</h3>
        <p className="text-muted-foreground mb-4 text-sm">{description}</p>

        <Button
          variant="ghost"
          className="gap-2 p-0 h-auto text-primary hover:text-accent group-hover:translate-x-1 transition-transform"
        >
          {t("home.startQuiz")}
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default CategoryCard;
