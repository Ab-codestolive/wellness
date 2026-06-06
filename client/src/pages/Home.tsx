import { useAuth } from "@/_core/hooks/useAuth";
import { useTranslation } from "@/hooks/useTranslation";
import { MoodCheckIn } from "@/components/MoodCheckIn";
import { WellnessDashboard } from "@/components/WellnessDashboard";

export default function Home() {
  const { user } = useAuth();
  const { t } = useTranslation();

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div>
        <h2 className="text-3xl font-bold text-foreground">
          {t("dashboard.welcome", { name: user?.name || "User" })}
        </h2>
        <p className="text-muted-foreground mt-1">{t("home.subtitle")}</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Mood Check-in */}
        <div className="lg:col-span-1">
          <MoodCheckIn />
        </div>

        {/* Right Column - Dashboard */}
        <div className="lg:col-span-2">
          <WellnessDashboard />
        </div>
      </div>
    </div>
  );
}
