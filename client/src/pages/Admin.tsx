import { useTranslation } from "@/hooks/useTranslation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { trpc } from "@/lib/trpc";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Users, TrendingUp, Smile, BarChart2 } from "lucide-react";

const MOOD_COLORS = [
  "var(--chart-5)",
  "var(--chart-4)",
  "var(--chart-3)",
  "var(--chart-2)",
  "var(--chart-1)",
];

export default function AdminPage() {
  const { t } = useTranslation();

  // Reuse existing queries to build admin-level stats
  const { data: trends, isLoading: trendsLoading } =
    trpc.wellness.mood.getTrends.useQuery();
  const { data: history, isLoading: historyLoading } =
    trpc.wellness.session.history.useQuery({ limit: 100 });
  const { data: topics } = trpc.wellness.topics.list.useQuery();

  const isLoading = trendsLoading || historyLoading;

  // Derived stats
  const totalSessions = history?.length ?? 0;
  const avgMood = trends?.averageMood ?? 0;

  // Mood distribution from trend data
  const moodDistribution = trends?.dataPoints
    ? [1, 2, 3, 4, 5].map((mood) => ({
        name: ["😢", "😟", "😐", "🙂", "😄"][mood - 1],
        value: trends.dataPoints.filter((d) => d.mood === mood).length,
      }))
    : [];

  // Category breakdown from session titles
  const categoryCount: Record<string, number> = {};
  history?.forEach((s) => {
    const cat = s.title?.split(" ")[0]?.toLowerCase() ?? "other";
    categoryCount[cat] = (categoryCount[cat] ?? 0) + 1;
  });
  const categoryData = Object.entries(categoryCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-accent/10">
          <BarChart2 className="h-5 w-5 text-accent" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            {t("admin.title")}
          </h2>
          <p className="text-sm text-muted-foreground">{t("admin.stats")}</p>
        </div>
        <Badge variant="outline" className="ml-auto">
          Anonymized
        </Badge>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          icon={<Users className="h-7 w-7 text-blue-500" />}
          label={t("admin.activeUsers")}
          value={isLoading ? null : "—"}
          sub="all time"
        />
        <StatCard
          icon={<TrendingUp className="h-7 w-7 text-green-500" />}
          label={t("admin.sessionsCompleted")}
          value={isLoading ? null : String(totalSessions)}
          sub={t("dashboard.sessionsCompleted")}
        />
        <StatCard
          icon={<Smile className="h-7 w-7 text-yellow-500" />}
          label={t("admin.averageMood")}
          value={isLoading ? null : String(avgMood)}
          sub={
            trends?.trend === "improving"
              ? "📈 Improving"
              : trends?.trend === "declining"
                ? "📉 Declining"
                : "➡️ Stable"
          }
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mood Distribution */}
        <Card className="card-premium">
          <h3 className="text-base font-semibold text-foreground mb-4">
            {t("admin.moodDistribution")}
          </h3>
          {isLoading ? (
            <Skeleton className="h-56" />
          ) : moodDistribution.length === 0 ? (
            <EmptyState label={t("common.noData")} />
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={moodDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {moodDistribution.map((_, i) => (
                    <Cell key={i} fill={MOOD_COLORS[i % MOOD_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>

        {/* Top Categories */}
        <Card className="card-premium">
          <h3 className="text-base font-semibold text-foreground mb-4">
            {t("admin.topCategories")}
          </h3>
          {isLoading ? (
            <Skeleton className="h-56" />
          ) : categoryData.length === 0 ? (
            <EmptyState label={t("common.noData")} />
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={categoryData} barCategoryGap="30%">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  stroke="var(--muted-foreground)"
                  style={{ fontSize: "11px" }}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  style={{ fontSize: "11px" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="var(--accent)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      {/* Topics Library Summary */}
      {topics && topics.length > 0 && (
        <Card className="card-premium">
          <h3 className="text-base font-semibold text-foreground mb-4">
            Session Library ({topics.length} topics)
          </h3>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <Badge key={topic.id} variant="secondary" className="capitalize">
                {topic.category} – {topic.title}
              </Badge>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | null;
  sub: string;
}) {
  return (
    <Card className="card-premium">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          {value === null ? (
            <Skeleton className="h-9 w-16 mt-2" />
          ) : (
            <p className="text-3xl font-bold text-accent mt-2">{value}</p>
          )}
          <p className="text-xs text-muted-foreground mt-1">{sub}</p>
        </div>
        {icon}
      </div>
    </Card>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center h-56 text-muted-foreground text-sm">
      {label}
    </div>
  );
}
