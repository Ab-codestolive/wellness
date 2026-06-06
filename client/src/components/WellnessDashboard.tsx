import { useTranslation } from "@/hooks/useTranslation";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Smile, TrendingUp } from "lucide-react";

interface WellnessDashboardProps {
  historyOnly?: boolean;
}

export function WellnessDashboard({ historyOnly = false }: WellnessDashboardProps) {
  const { t } = useTranslation();
  const { data: trends, isLoading } = trpc.wellness.mood.getTrends.useQuery();
  const { data: history, isLoading: historyLoading } =
    trpc.wellness.session.history.useQuery({ limit: 10 });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  const moodEmojis: Record<number, string> = {
    1: "😢",
    2: "😟",
    3: "😐",
    4: "🙂",
    5: "😄",
  };

  const trendLabel =
    trends?.trend === "improving"
      ? "📈 " + t("dashboard.moodTrend")
      : trends?.trend === "declining"
        ? "📉 " + t("dashboard.moodTrend")
        : "➡️ " + t("dashboard.moodTrend");

  if (historyOnly) {
    return (
      <div className="space-y-4">
        {historyLoading ? (
          <Skeleton className="h-64" />
        ) : history && history.length > 0 ? (
          <Card className="card-premium">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {t("session.history")}
            </h3>
            <div className="space-y-3">
              {history.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div>
                    <p className="font-medium text-foreground">{session.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(session.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-accent">
                    {Math.round(session.duration / 60)} {t("session.minutes")}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        ) : (
          <Card className="card-premium">
            <p className="text-muted-foreground text-sm text-center py-8">
              {t("common.noData")}
            </p>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="card-premium">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("dashboard.streak")}</p>
              <p className="text-3xl font-bold text-accent mt-2">7</p>
              <p className="text-xs text-muted-foreground mt-1">{t("dashboard.days")}</p>
            </div>
            <Flame className="h-8 w-8 text-orange-500" />
          </div>
        </Card>

        <Card className="card-premium">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                {t("dashboard.sessionsCompleted")}
              </p>
              <p className="text-3xl font-bold text-accent mt-2">
                {history?.length || 0}
              </p>
              <p className="text-xs text-muted-foreground mt-1">this month</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-500" />
          </div>
        </Card>

        <Card className="card-premium">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("dashboard.averageMood")}</p>
              <p className="text-3xl font-bold text-accent mt-2">
                {trends?.averageMood || 3}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{trendLabel}</p>
            </div>
            <Smile className="h-8 w-8 text-blue-500" />
          </div>
        </Card>
      </div>

      {/* Mood Trend Chart */}
      {trends?.dataPoints && trends.dataPoints.length > 0 && (
        <Card className="card-premium">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            {t("dashboard.moodTrend")}
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trends.dataPoints}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="date"
                stroke="var(--muted-foreground)"
                style={{ fontSize: "12px" }}
              />
              <YAxis
                domain={[1, 5]}
                stroke="var(--muted-foreground)"
                style={{ fontSize: "12px" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [
                  `${moodEmojis[value] || "😐"} ${value}`,
                  t("dashboard.averageMood"),
                ]}
              />
              <Line
                type="monotone"
                dataKey="mood"
                stroke="var(--accent)"
                strokeWidth={2}
                dot={{ fill: "var(--accent)", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Recent Sessions */}
      {history && history.length > 0 && (
        <Card className="card-premium">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            {t("session.history")}
          </h3>
          <div className="space-y-3">
            {history.slice(0, 5).map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div>
                  <p className="font-medium text-foreground">{session.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(session.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-sm font-semibold text-accent">
                  {Math.round(session.duration / 60)} {t("session.minutes")}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
