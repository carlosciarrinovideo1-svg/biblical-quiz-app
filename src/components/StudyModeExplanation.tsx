import { BookOpen, Lightbulb } from "lucide-react";
import { useTranslation } from "react-i18next";

interface StudyModeExplanationProps {
  explanation: string;
  reference?: string;
  isVisible: boolean;
}

const StudyModeExplanation = ({ explanation, reference, isVisible }: StudyModeExplanationProps) => {
  const { t } = useTranslation();

  if (!isVisible || !explanation) return null;

  return (
    <div className="mt-4 p-4 bg-primary/10 rounded-xl border border-primary/30 animate-fade-in">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
          <Lightbulb className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-foreground flex items-center gap-2 mb-2">
            <BookOpen className="w-4 h-4" />
            {t("studyMode.explanation", { defaultValue: "Spiegazione Biblica" })}
          </h4>
          <p className="text-muted-foreground leading-relaxed">{explanation}</p>
          {reference && (
            <p className="mt-2 text-sm font-medium text-primary">
              📖 {reference}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudyModeExplanation;
