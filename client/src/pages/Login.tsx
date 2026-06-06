import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { useTranslation } from "@/hooks/useTranslation";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Heart, Zap, TrendingUp } from "lucide-react";

export default function Login() {
  const { isAuthenticated, loading } = useAuth();
  const { t } = useTranslation();
  const [, setLocation] = useLocation();

  // Redirect to home if already authenticated
  useEffect(() => {
    if (!loading && isAuthenticated) {
      setLocation("/");
    }
  }, [loading, isAuthenticated, setLocation]);

  if (loading || isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/50 backdrop-blur">
        <div className="container flex items-center justify-between h-16">
          <div>
            <h1 className="text-2xl font-bold text-accent">{t("home.title")}</h1>
          </div>
          <LanguageToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
          {/* Left Side - Features */}
          <div className="hidden md:flex flex-col justify-center space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                {t("home.title")}
              </h2>
              <p className="text-lg text-muted-foreground">
                {t("home.subtitle")}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">AI-Powered Sessions</h3>
                  <p className="text-sm text-muted-foreground">
                    Personalized 3-7 minute coaching sessions tailored to your mood
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                    <Heart className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Daily Check-ins</h3>
                  <p className="text-sm text-muted-foreground">
                    Track your mood with emoji or scale-based inputs
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                    <TrendingUp className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Progress Tracking</h3>
                  <p className="text-sm text-muted-foreground">
                    Visualize your wellness journey with charts and insights
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Card */}
          <div className="flex items-center justify-center">
            <Card className="card-premium w-full max-w-sm">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground">
                    {t("auth.loginTitle")}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t("auth.loginSubtitle")}
                  </p>
                </div>

                <div className="space-y-4">
                  <Button
                    onClick={() => window.location.href = getLoginUrl()}
                    className="w-full btn-premium-primary"
                    size="lg"
                  >
                    {t("home.login")}
                  </Button>
                </div>

                <div className="text-center text-xs text-muted-foreground">
                  <p>Secure login powered by Manus</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-background/50 backdrop-blur py-4">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2026 Wellness Coaching. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
