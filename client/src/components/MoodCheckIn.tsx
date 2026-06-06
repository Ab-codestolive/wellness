import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

const MOOD_EMOJIS = ["😢", "😟", "😐", "🙂", "😄"];
const MOOD_LABELS = ["mood.veryBad", "mood.bad", "mood.neutral", "mood.good", "mood.veryGood"];

export function MoodCheckIn() {
  const { t } = useTranslation();
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [inputMethod, setInputMethod] = useState<"emoji" | "scale">("emoji");

  const submitMood = trpc.wellness.mood.submit.useMutation({
    onSuccess: () => {
      toast.success(t("mood.submitted"));
      setSelectedMood(null);
      setNotes("");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit mood");
    },
  });

  const handleSubmit = () => {
    if (selectedMood === null) {
      toast.error("Please select a mood");
      return;
    }

    submitMood.mutate({
      mood: selectedMood + 1, // Convert 0-4 to 1-5
      emoji: MOOD_EMOJIS[selectedMood],
      notes: notes || undefined,
    });
  };

  return (
    <Card className="card-premium">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{t("mood.title")}</h3>
          <p className="text-sm text-muted-foreground mt-1">{t("mood.subtitle")}</p>
        </div>

        {/* Input method toggle */}
        <div className="flex gap-2">
          <Button
            variant={inputMethod === "emoji" ? "default" : "outline"}
            size="sm"
            onClick={() => setInputMethod("emoji")}
          >
            {t("mood.emoji")}
          </Button>
          <Button
            variant={inputMethod === "scale" ? "default" : "outline"}
            size="sm"
            onClick={() => setInputMethod("scale")}
          >
            {t("mood.scale")}
          </Button>
        </div>

        {/* Emoji input */}
        {inputMethod === "emoji" && (
          <div className="flex justify-between gap-2">
            {MOOD_EMOJIS.map((emoji, index) => (
              <button
                key={index}
                onClick={() => setSelectedMood(index)}
                className={`flex-1 py-4 text-4xl rounded-lg transition-all duration-200 ${
                  selectedMood === index
                    ? "bg-accent/20 scale-110 ring-2 ring-accent"
                    : "bg-muted hover:bg-muted/80"
                }`}
                title={t(MOOD_LABELS[index])}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        {/* Scale input */}
        {inputMethod === "scale" && (
          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max="4"
              value={selectedMood ?? 2}
              onChange={(e) => setSelectedMood(parseInt(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-accent"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{t("mood.veryBad")}</span>
              <span>{t("mood.bad")}</span>
              <span>{t("mood.neutral")}</span>
              <span>{t("mood.good")}</span>
              <span>{t("mood.veryGood")}</span>
            </div>
            {selectedMood !== null && (
              <div className="text-center text-2xl mt-4">
                {MOOD_EMOJIS[selectedMood]}
              </div>
            )}
          </div>
        )}

        {/* Notes */}
        <div>
          <label className="text-sm font-medium text-foreground">
            {t("session.feedback")} ({t("common.cancel")})
          </label>
          <Textarea
            placeholder="Optional notes about your mood..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="input-premium mt-2 min-h-20"
          />
        </div>

        {/* Submit button */}
        <Button
          onClick={handleSubmit}
          disabled={selectedMood === null || submitMood.isPending}
          className="w-full btn-premium-primary"
        >
          {submitMood.isPending ? t("common.loading") : t("mood.submit")}
        </Button>
      </div>
    </Card>
  );
}
