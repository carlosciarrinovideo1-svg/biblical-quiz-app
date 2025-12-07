import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { Question, getTranslatedQuestion, getTranslatedOptions, getTranslatedExplanation } from "@/data/questions";
import { useTranslation } from "react-i18next";
import StudyModeExplanation from "./StudyModeExplanation";

interface QuestionCardProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
  studyMode?: boolean;
}

const QuestionCard = ({ question, onAnswer, questionNumber, totalQuestions, studyMode = false }: QuestionCardProps) => {
  const { t, i18n } = useTranslation();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const translatedQuestion = getTranslatedQuestion(question, i18n.language);
  const translatedOptions = getTranslatedOptions(question, i18n.language);
  const translatedExplanation = getTranslatedExplanation(question, i18n.language);

  const handleAnswer = (index: number) => {
    if (showResult) return;

    setSelectedAnswer(index);
    setShowResult(true);
    const isCorrect = index === question.correctAnswer;

    const delay = studyMode ? 5000 : (isCorrect ? 1000 : 2000);
    
    setTimeout(() => {
      onAnswer(isCorrect);
      setSelectedAnswer(null);
      setShowResult(false);
    }, delay);
  };

  const getButtonStyle = (index: number) => {
    if (!showResult) {
      return "bg-card hover:bg-secondary border-2 border-border hover:border-primary/50";
    }

    if (index === question.correctAnswer) {
      return "bg-success/20 border-2 border-success text-success";
    }

    if (index === selectedAnswer && index !== question.correctAnswer) {
      return "bg-destructive/20 border-2 border-destructive text-destructive";
    }

    return "bg-card border-2 border-border opacity-50";
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="mb-6 text-center">
        <span className="text-sm text-muted-foreground">
          {t("quiz.question")} {questionNumber} {t("quiz.of")} {totalQuestions}
        </span>
      </div>

      <div className="bg-card rounded-2xl p-8 border shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-foreground leading-relaxed">
          {translatedQuestion}
        </h2>
      </div>

      <div className="grid gap-4">
        {translatedOptions.map((option, index) => (
          <Button
            key={index}
            variant="ghost"
            className={`h-auto py-4 px-6 text-left justify-start text-lg font-medium transition-all duration-200 ${getButtonStyle(index)}`}
            onClick={() => handleAnswer(index)}
            disabled={showResult}
          >
            <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-4 text-primary font-bold">
              {String.fromCharCode(65 + index)}
            </span>
            <span className="flex-1">{option}</span>
            {showResult && index === question.correctAnswer && (
              <Check className="w-6 h-6 text-success ml-2" />
            )}
            {showResult && index === selectedAnswer && index !== question.correctAnswer && (
              <X className="w-6 h-6 text-destructive ml-2" />
            )}
          </Button>
        ))}
      </div>

      {showResult && selectedAnswer !== question.correctAnswer && (
        <div className="mt-6 p-4 bg-accent/10 rounded-xl border border-accent/30 animate-fade-in">
          <p className="text-foreground">
            <span className="font-bold text-accent">{t("quiz.correctAnswer", { defaultValue: "Risposta corretta" })}: </span>
            {translatedOptions[question.correctAnswer]}
          </p>
        </div>
      )}

      {studyMode && showResult && (
        <StudyModeExplanation
          explanation={translatedExplanation}
          reference={question.reference}
          isVisible={showResult}
        />
      )}
    </div>
  );
};

export default QuestionCard;
