/**
 * Internationalization (i18n) system for English and Amharic
 */

export type Language = "en" | "am";

export const LANGUAGES: Record<Language, string> = {
  en: "English",
  am: "አማርኛ",
};

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation & Layout
    "nav.dashboard": "Dashboard",
    "nav.sessions": "Sessions",
    "nav.profile": "Profile",
    "nav.admin": "Admin",
    "nav.logout": "Logout",
    "nav.language": "Language",

    // Home & Auth
    "home.title": "Wellness Coaching",
    "home.subtitle": "AI-powered personalized wellness sessions for your mental health",
    "home.cta": "Get Started",
    "home.login": "Login",
    "auth.loginTitle": "Welcome Back",
    "auth.loginSubtitle": "Sign in to continue your wellness journey",

    // Dashboard
    "dashboard.title": "My Wellness Dashboard",
    "dashboard.welcome": "Welcome back, {{name}}",
    "dashboard.streak": "Current Streak",
    "dashboard.days": "days",
    "dashboard.sessionsCompleted": "Sessions Completed",
    "dashboard.averageMood": "Average Mood",
    "dashboard.moodTrend": "Mood Trend",

    // Mood Check-in
    "mood.title": "How are you feeling today?",
    "mood.subtitle": "Your mood helps us personalize your sessions",
    "mood.emoji": "Choose an emoji",
    "mood.scale": "Or use the scale",
    "mood.veryBad": "Very Bad",
    "mood.bad": "Bad",
    "mood.neutral": "Neutral",
    "mood.good": "Good",
    "mood.veryGood": "Very Good",
    "mood.submit": "Submit",
    "mood.submitted": "Mood recorded successfully",

    // Sessions
    "session.title": "Wellness Sessions",
    "session.recommended": "Recommended for you",
    "session.library": "Session Library",
    "session.start": "Start Session",
    "session.duration": "Duration",
    "session.minutes": "minutes",
    "session.category": "Category",
    "session.stress": "Stress",
    "session.focus": "Focus",
    "session.sleep": "Sleep",
    "session.relationships": "Relationships",
    "session.burnout": "Burnout",
    "session.history": "Session History",
    "session.completed": "Completed",
    "session.rating": "Rate this session",
    "session.feedback": "Your feedback",
    "session.submit": "Submit Feedback",

    // Profile
    "profile.title": "My Profile",
    "profile.name": "Name",
    "profile.email": "Email",
    "profile.language": "Preferred Language",
    "profile.sessionLength": "Preferred Session Length",
    "profile.goals": "Wellness Goals",
    "profile.save": "Save Changes",
    "profile.saved": "Profile updated successfully",

    // Admin
    "admin.title": "Admin Dashboard",
    "admin.stats": "Statistics",
    "admin.activeUsers": "Active Users",
    "admin.sessionsCompleted": "Total Sessions Completed",
    "admin.averageMood": "Average Mood",
    "admin.moodDistribution": "Mood Distribution",
    "admin.topCategories": "Top Categories",
    "admin.dateRange": "Date Range",
    "admin.from": "From",
    "admin.to": "To",

    // Common
    "common.loading": "Loading...",
    "common.error": "An error occurred",
    "common.retry": "Retry",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.back": "Back",
    "common.next": "Next",
    "common.previous": "Previous",
    "common.close": "Close",
    "common.success": "Success",
    "common.noData": "No data available",
    // Sessions page additions
    "session.newSession": "New Session",
    "session.noHistory": "No sessions yet. Start your first session!",
    "session.complete": "Complete Session",

    // Admin
    "admin.access": "Admin Access",
    "admin.noAccess": "You do not have admin access.",

    // Suggestions
    "suggestions.title": "Recommended for You",
    "suggestions.start": "Start Suggested Session",

  },
  am: {
    // Navigation & Layout
    "nav.dashboard": "ዳሽቦርድ",
    "nav.sessions": "ክፍለ ጊዜዎች",
    "nav.profile": "ፕሮፋይል",
    "nav.admin": "አስተዳዳሪ",
    "nav.logout": "ውጣ",
    "nav.language": "ቋንቋ",

    // Home & Auth
    "home.title": "wellness ሥልጠና",
    "home.subtitle": "ለአእምሮ ጤና ሙሉ በሙሉ ተሞክሮ የ AI ሥልጠና",
    "home.cta": "ይጀምሩ",
    "home.login": "ግባ",
    "auth.loginTitle": "እንደገና ደህና መጡ",
    "auth.loginSubtitle": "ወደ wellness ጉዞ ለመቀጠል ይግቡ",

    // Dashboard
    "dashboard.title": "የእኔ Wellness ዳሽቦርድ",
    "dashboard.welcome": "እንደገና ደህና መጡ, {{name}}",
    "dashboard.streak": "የአሁኑ ሕብረቁምፊ",
    "dashboard.days": "ቀናት",
    "dashboard.sessionsCompleted": "ክፍለ ጊዜዎች ተጠናቀዋል",
    "dashboard.averageMood": "አማካይ ስሜት",
    "dashboard.moodTrend": "ስሜት ዝንባሌ",

    // Mood Check-in
    "mood.title": "ዛሬ እንዴት ስሜት ይሰማዎ?",
    "mood.subtitle": "ስሜትዎ ሥልጠናዎን ለማስተካከል ይረዳናል",
    "mood.emoji": "ኢሞጂ ይምረጡ",
    "mood.scale": "ወይም ሚዛንን ይጠቀሙ",
    "mood.veryBad": "በጣም መጥፎ",
    "mood.bad": "መጥፎ",
    "mood.neutral": "ገለልተኛ",
    "mood.good": "ጥሩ",
    "mood.veryGood": "በጣም ጥሩ",
    "mood.submit": "ያስገቡ",
    "mood.submitted": "ስሜት በተሳካ ሁኔታ ተመዝግቧል",

    // Sessions
    "session.title": "Wellness ክፍለ ጊዜዎች",
    "session.recommended": "ለእርስዎ ይመከራል",
    "session.library": "ክፍለ ጊዜ ቤተ-መጻሕፍት",
    "session.start": "ክፍለ ጊዜ ይጀምሩ",
    "session.duration": "ቆይታ",
    "session.minutes": "ደቂቃዎች",
    "session.category": "ምድብ",
    "session.stress": "ጭንቀት",
    "session.focus": "ትኩረት",
    "session.sleep": "ማንበብ",
    "session.relationships": "ግንኙነቶች",
    "session.burnout": "ውጣ ውረድ",
    "session.history": "ክፍለ ጊዜ ታሪክ",
    "session.completed": "ተጠናቀዋል",
    "session.rating": "ይህ ክፍለ ጊዜ ደረጃ ይስጡ",
    "session.feedback": "ግብረ-ሙከራ",
    "session.submit": "ግብረ-ሙከራ ያስገቡ",

    // Profile
    "profile.title": "ፕሮፋይሌ",
    "profile.name": "ስም",
    "profile.email": "ኢሜይል",
    "profile.language": "ተመራጭ ቋንቋ",
    "profile.sessionLength": "ተመራጭ ክፍለ ጊዜ ርዝመት",
    "profile.goals": "Wellness ግቦች",
    "profile.save": "ለውጦች ያስቀምጡ",
    "profile.saved": "ፕሮፋይል በተሳካ ሁኔታ ተዘምኗል",

    // Admin
    "admin.title": "አስተዳዳሪ ዳሽቦርድ",
    "admin.stats": "ስታቲስቲክስ",
    "admin.activeUsers": "ንቁ ተጠቃሚዎች",
    "admin.sessionsCompleted": "ጠቅላላ ክፍለ ጊዜዎች ተጠናቀዋል",
    "admin.averageMood": "አማካይ ስሜት",
    "admin.moodDistribution": "ስሜት ስርጭት",
    "admin.topCategories": "ከፍተኛ ምድቦች",
    "admin.dateRange": "የቀን ክልል",
    "admin.from": "ከ",
    "admin.to": "ወደ",

    // Common
    "common.loading": "ሊሰቀል ነው...",
    "common.error": "ስህተት ተከስቷል",
    "common.retry": "እንደገና ሞክር",
    "common.cancel": "ይቅር",
    "common.save": "ያስቀምጡ",
    "common.delete": "ሰርዝ",
    "common.edit": "ያርትዑ",
    "common.back": "ተመለስ",
    "common.next": "ቀጣይ",
    "common.previous": "ቀዳሚ",
    "common.close": "ዝጋ",
    "common.success": "ስኬት",
    "common.noData": "ምንም ውሂብ አይገኝም",
    // Sessions page additions
    "session.newSession": "አዲስ ክፍለ ጊዜ",
    "session.noHistory": "እስካሁን ምንም ክፍለ ጊዜ የለም። የመጀመሪያ ክፍለ ጊዜዎን ይጀምሩ!",
    "session.complete": "ክፍለ ጊዜ ይጨርሱ",

    // Admin
    "admin.access": "አስተዳዳሪ መዳረሻ",
    "admin.noAccess": "አስተዳዳሪ መዳረሻ የለዎትም።",

    // Suggestions
    "suggestions.title": "ለእርስዎ ይመከራሉ",
    "suggestions.start": "የተጠቆሙ ክፍለ ጊዜ ይጀምሩ",

  },
};

/**
 * Get translated text with optional variable substitution
 * @param key Translation key (e.g., "home.title")
 * @param language Language code ("en" or "am")
 * @param variables Optional variables to substitute (e.g., {name: "John"})
 */
export function t(
  key: string,
  language: Language = "en",
  variables?: Record<string, string>
): string {
  let text = translations[language]?.[key] || translations.en[key] || key;

  if (variables) {
    Object.entries(variables).forEach(([varKey, varValue]) => {
      text = text.replace(`{{${varKey}}}`, varValue);
    });
  }

  return text;
}
