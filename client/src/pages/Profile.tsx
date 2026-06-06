import { useState, useEffect } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { LanguageToggle } from "@/components/LanguageToggle";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { User, Clock, Target, Globe } from "lucide-react";

export default function ProfilePage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { language } = useLanguage();

  const { data: profile } = trpc.wellness.profile.get.useQuery();
  const updateProfile = trpc.wellness.profile.update.useMutation({
    onSuccess: () => toast.success(t("profile.saved")),
    onError: (e) => toast.error(e.message || t("common.error")),
  });

  const [sessionLength, setSessionLength] = useState(5);
  const [goals, setGoals] = useState("");

  useEffect(() => {
    if (profile) {
      setSessionLength(profile.preferredSessionLength ?? 5);
      setGoals(profile.wellnessGoals ?? "");
    }
  }, [profile]);

  const handleSave = () => {
    updateProfile.mutate({
      language,
      preferredSessionLength: sessionLength,
      wellnessGoals: goals || undefined,
    });
  };

  const sessionLengthLabel: Record<number, string> = {
    3: "3 min",
    4: "4 min",
    5: "5 min",
    6: "6 min",
    7: "7 min",
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          {t("profile.title")}
        </h2>
      </div>

      {/* Account info (read-only) */}
      <Card className="card-premium space-y-4">
        <div className="flex items-center gap-3 pb-2 border-b border-border">
          <div className="p-2 rounded-lg bg-accent/10">
            <User className="h-4 w-4 text-accent" />
          </div>
          <span className="font-medium text-foreground">Account</span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">{t("profile.name")}</p>
            <p className="font-medium text-foreground mt-0.5">
              {user?.name || "—"}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">{t("profile.email")}</p>
            <p className="font-medium text-foreground mt-0.5 truncate">
              {user?.email || "—"}
            </p>
          </div>
        </div>
      </Card>

      {/* Language */}
      <Card className="card-premium space-y-4">
        <div className="flex items-center gap-3 pb-2 border-b border-border">
          <div className="p-2 rounded-lg bg-accent/10">
            <Globe className="h-4 w-4 text-accent" />
          </div>
          <span className="font-medium text-foreground">
            {t("profile.language")}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {t("nav.language")}
          </p>
          <LanguageToggle />
        </div>
      </Card>

      {/* Session Length */}
      <Card className="card-premium space-y-4">
        <div className="flex items-center gap-3 pb-2 border-b border-border">
          <div className="p-2 rounded-lg bg-accent/10">
            <Clock className="h-4 w-4 text-accent" />
          </div>
          <span className="font-medium text-foreground">
            {t("profile.sessionLength")}
          </span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {t("session.duration")}
            </span>
            <span className="font-semibold text-accent">
              {sessionLengthLabel[sessionLength] ?? `${sessionLength} min`}
            </span>
          </div>
          <Slider
            min={3}
            max={7}
            step={1}
            value={[sessionLength]}
            onValueChange={([v]) => setSessionLength(v)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>3 min</span>
            <span>5 min</span>
            <span>7 min</span>
          </div>
        </div>
      </Card>

      {/* Wellness Goals */}
      <Card className="card-premium space-y-4">
        <div className="flex items-center gap-3 pb-2 border-b border-border">
          <div className="p-2 rounded-lg bg-accent/10">
            <Target className="h-4 w-4 text-accent" />
          </div>
          <span className="font-medium text-foreground">
            {t("profile.goals")}
          </span>
        </div>

        <Textarea
          value={goals}
          onChange={(e) => setGoals(e.target.value)}
          placeholder={
            language === "am"
              ? "የወሉዎ ሁኔታ ይፃፉ..."
              : "Describe your wellness goals..."
          }
          className="input-premium min-h-24 resize-none"
        />
      </Card>

      <Button
        onClick={handleSave}
        disabled={updateProfile.isPending}
        className="w-full btn-premium-primary h-11"
      >
        {updateProfile.isPending ? t("common.loading") : t("profile.save")}
      </Button>
    </div>
  );
}
