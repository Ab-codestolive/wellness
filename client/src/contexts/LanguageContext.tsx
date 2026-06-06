import React, { createContext, useContext, useEffect, useState } from "react";
import { Language, LANGUAGES } from "@shared/i18n";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isAmharic: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [isHydrated, setIsHydrated] = useState(false);

  // Initialize from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("wellness-language") as Language | null;
    if (saved && (saved === "en" || saved === "am")) {
      setLanguageState(saved);
    }
    setIsHydrated(true);
  }, []);

  // Update document language attr (Amharic is LTR)
  useEffect(() => {
    if (isHydrated) {
      document.documentElement.dir = "ltr";
      document.documentElement.lang = language;
    }
  }, [language, isHydrated]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("wellness-language", lang);
    // Profile update is handled lazily by ProfilePage when saving
  };

  if (!isHydrated) return <>{children}</>;

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, isAmharic: language === "am" }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
