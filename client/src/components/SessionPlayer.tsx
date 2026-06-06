import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Streamdown } from "streamdown";
import {
  Play,
  Star,
  Clock,
  Brain,
  Heart,
  Moon,
  Users,
  Zap,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const CATEGORIES = [
  { id: "stress", icon: Brain, colorClass: "text-purple-500 bg-purple-50" },
  { id: "focus", icon: Zap, colorClass: "text-yellow-500 bg-yellow-50" },
  { id: "sleep", icon: Moon, colorClass: "text-blue-500 bg-blue-50" },
  { id: "relationships", icon: Users, colorClass: "text-pink-500 bg-pink-50" },
  { id: "burnout", icon: Heart, colorClass: "text-red-500 bg-red-50" },
] as const;

type Category = (typeof CATEGORIES)[number]["id"];

export function SessionPlayer() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<Category>("stress");
  const [currentMood, setCurrentMood] = useState<number>(3);
  const [sessionContent, setSessionContent] = useState<string | null>(null);
  const [sessionDuration, setSessionDuration] = useState<number>(0);
  const [rating, setRating] = useState<number | null>(null);
  const [phase, setPhase] = useState<"select" | "playing" | "complete">(
    "select"
  );
  const [readProgress, setReadProgress] = useState(0);

  const generateSession = trpc.wellness.session.generate.useMutation({
    onSuccess: (data) => {
      setSessionContent(String(data.content));
      setSessionDuration(data.duration);
      setPhase("playing");
      setReadProgress(0);
    },
    onError: (err) => {
      toast.error(err.message || t("common.error"));
    },
  });

  const recordCompletion = trpc.wellness.session.recordCompletion.useMutation({
    onSuccess: () => {
      toast.success(t("session.completed"));
    },
  });

  const handleStart = () => {
    generateSession.mutate({
      category: selectedCategory,
      currentMood,
      language,
    });
  };

  const handleComplete = () => {
    setPhase("complete");
  };

  const handleRatingSubmit = async () => {
    toast.success(t("profile.saved"));
    setPhase("select");
    setSessionContent(null);
    setRating(null);
    setReadProgress(0);
  };

  const moodEmojis = ["😢", "😟", "😐", "🙂", "😄"];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Category & Mood Selection */}
      {phase === "select" && (
        <Card className="card-premium">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                {t("session.title")}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {t("session.recommended")}
              </p>
            </div>

            {/* Category Selection */}
            <div>
              <p className="text-sm font-medium text-foreground mb-3">
                {t("session.category")}
              </p>
              <div className="wellness-grid">
                {CATEGORIES.map(({ id, icon: Icon, colorClass }) => (
                  <button
                    key={id}
                    onClick={() => setSelectedCategory(id)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                      selectedCategory === id
                        ? "border-accent bg-accent/5 shadow-sm"
                        : "border-border hover:border-accent/40 bg-card"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${colorClass}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-medium text-foreground capitalize">
                      {t(`session.${id}`)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mood Selector */}
            <div>
              <p className="text-sm font-medium text-foreground mb-3">
                {t("mood.title")}
              </p>
              <div className="flex justify-between gap-2">
                {moodEmojis.map((emoji, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentMood(i + 1)}
                    className={`flex-1 py-3 text-3xl rounded-xl transition-all duration-200 ${
                      currentMood === i + 1
                        ? "bg-accent/20 scale-110 ring-2 ring-accent"
                        : "bg-muted hover:bg-muted/60"
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleStart}
              disabled={generateSession.isPending}
              className="w-full btn-premium-primary h-12 text-base"
            >
              {generateSession.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("common.loading")}
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  {t("session.start")}
                </>
              )}
            </Button>
          </div>
        </Card>
      )}

      {/* Session Playing */}
      {phase === "playing" && sessionContent && (
        <Card className="card-premium">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="capitalize">
                  {t(`session.${selectedCategory}`)}
                </Badge>
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Clock className="h-3.5 w-3.5" />
                  <span>
                    {Math.round(sessionDuration / 60)} {t("session.minutes")}
                  </span>
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setPhase("select");
                  setSessionContent(null);
                }}
              >
                {t("common.back")}
              </Button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1">
              <Progress value={readProgress} className="h-1.5" />
              <p className="text-xs text-muted-foreground text-right">
                {readProgress}% {t("session.completed")}
              </p>
            </div>

            {/* Session Content */}
            <ScrollArea className="h-96 rounded-lg bg-muted/30 p-4">
              <div
                className="prose prose-sm max-w-none dark:prose-invert leading-relaxed"
                onScroll={(e) => {
                  const el = e.currentTarget;
                  const pct = Math.round(
                    (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
                  );
                  setReadProgress(Math.min(100, pct));
                }}
              >
                <Streamdown>{sessionContent}</Streamdown>
              </div>
            </ScrollArea>

            <Button
              onClick={handleComplete}
              className="w-full btn-premium-primary"
            >
              <CheckCircle2 className="mr-2 h-4 w-4" />
              {t("session.completed")}
            </Button>
          </div>
        </Card>
      )}

      {/* Session Complete – Rating */}
      {phase === "complete" && (
        <Card className="card-premium">
          <div className="space-y-6 text-center">
            <div>
              <div className="text-5xl mb-3">🌟</div>
              <h3 className="text-xl font-bold text-foreground">
                {t("common.success")}!
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {t("session.completed")}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-3">
                {t("session.rating")}
              </p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-8 w-8 ${
                        rating !== null && star <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setPhase("select");
                  setSessionContent(null);
                  setRating(null);
                }}
              >
                {t("common.back")}
              </Button>
              <Button
                className="flex-1 btn-premium-primary"
                onClick={handleRatingSubmit}
              >
                {t("session.submit")}
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
