import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@shared/i18n";

/**
 * Hook for accessing translations in React components
 * Usage: const { t } = useTranslation();
 *        const text = t("home.title");
 */
export function useTranslation() {
  const { language } = useLanguage();

  return {
    t: (key: string, variables?: Record<string, string>) =>
      t(key, language, variables),
    language,
  };
}
