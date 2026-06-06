import { useTranslation } from "@/hooks/useTranslation";
import { SessionPlayer } from "@/components/SessionPlayer";
import { WellnessDashboard } from "@/components/WellnessDashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, History } from "lucide-react";

export default function SessionsPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          {t("session.title")}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          {t("session.library")}
        </p>
      </div>

      <Tabs defaultValue="new">
        <TabsList className="mb-4">
          <TabsTrigger value="new" className="gap-2">
            <Play className="h-4 w-4" />
            {t("session.start")}
          </TabsTrigger>
          <TabsTrigger value="history" className="gap-2">
            <History className="h-4 w-4" />
            {t("session.history")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="new">
          <SessionPlayer />
        </TabsContent>

        <TabsContent value="history">
          <WellnessDashboard historyOnly />
        </TabsContent>
      </Tabs>
    </div>
  );
}
