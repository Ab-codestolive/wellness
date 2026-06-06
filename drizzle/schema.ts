import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * User wellness profile - stores preferences and goals
 */
export const userProfiles = mysqlTable("userProfiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  language: mysqlEnum("language", ["en", "am"]).default("en").notNull(),
  preferredSessionLength: int("preferredSessionLength").default(5).notNull(), // 3-7 minutes
  wellnessGoals: text("wellnessGoals"), // JSON array of goals
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserProfile = typeof userProfiles.$inferSelect;
export type InsertUserProfile = typeof userProfiles.$inferInsert;

/**
 * Daily mood check-ins - tracks user mood over time
 */
export const moodCheckIns = mysqlTable("moodCheckIns", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  mood: int("mood").notNull(), // 1-5 scale
  emoji: varchar("emoji", { length: 10 }), // Optional emoji representation
  notes: text("notes"), // Optional user notes
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MoodCheckIn = typeof moodCheckIns.$inferSelect;
export type InsertMoodCheckIn = typeof moodCheckIns.$inferInsert;

/**
 * Wellness session topics/library
 */
export const wellnessTopics = mysqlTable("wellnessTopics", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  category: mysqlEnum("category", ["stress", "focus", "sleep", "relationships", "burnout"]).notNull(),
  keywords: text("keywords"), // JSON array for search
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type WellnessTopic = typeof wellnessTopics.$inferSelect;
export type InsertWellnessTopic = typeof wellnessTopics.$inferInsert;

/**
 * AI-generated wellness sessions
 */
export const wellnessSessions = mysqlTable("wellnessSessions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  topicId: int("topicId"),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(), // The AI-generated session content
  duration: int("duration").notNull(), // Duration in seconds (180-420)
  moodContext: int("moodContext"), // User's mood when session was generated
  isProactive: int("isProactive").default(0).notNull(), // 1 if suggested by system
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type WellnessSession = typeof wellnessSessions.$inferSelect;
export type InsertWellnessSession = typeof wellnessSessions.$inferInsert;

/**
 * Session history - tracks completed sessions
 */
export const sessionHistory = mysqlTable("sessionHistory", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  sessionId: int("sessionId").notNull(),
  completed: int("completed").default(0).notNull(), // 1 if fully completed
  completionPercentage: int("completionPercentage").default(0).notNull(), // 0-100
  rating: int("rating"), // 1-5 rating
  feedback: text("feedback"), // Optional user feedback
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SessionHistoryRecord = typeof sessionHistory.$inferSelect;
export type InsertSessionHistory = typeof sessionHistory.$inferInsert;

/**
 * Anonymized admin statistics (aggregated data)
 */
export const adminStats = mysqlTable("adminStats", {
  id: int("id").autoincrement().primaryKey(),
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  totalActiveUsers: int("totalActiveUsers").default(0).notNull(),
  totalSessionsCompleted: int("totalSessionsCompleted").default(0).notNull(),
  averageMood: varchar("averageMood", { length: 10 }), // Stored as string for precision
  moodDistribution: text("moodDistribution"), // JSON object {1: count, 2: count, ...}
  topCategories: text("topCategories"), // JSON array of top wellness categories
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AdminStat = typeof adminStats.$inferSelect;
export type InsertAdminStat = typeof adminStats.$inferInsert;