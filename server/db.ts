import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, userProfiles, moodCheckIns, wellnessSessions, wellnessTopics, sessionHistory } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ User Profile Queries ============

export async function getOrCreateUserProfile(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await db
    .select()
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);

  if (existing.length > 0) return existing[0];

  // Create new profile
  const newProfile = {
    userId,
    language: "en" as const,
    preferredSessionLength: 5,
  };

  await db.insert(userProfiles).values(newProfile);
  return { ...newProfile, id: 0, createdAt: new Date(), updatedAt: new Date() };
}

export async function updateUserProfile(
  userId: number,
  updates: { language?: "en" | "am"; preferredSessionLength?: number; wellnessGoals?: string }
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const safeUpdates: Record<string, unknown> = {};
  if (updates.language) safeUpdates.language = updates.language;
  if (updates.preferredSessionLength) safeUpdates.preferredSessionLength = updates.preferredSessionLength;
  if (updates.wellnessGoals) safeUpdates.wellnessGoals = updates.wellnessGoals;

  await db
    .update(userProfiles)
    .set(safeUpdates)
    .where(eq(userProfiles.userId, userId));
}

// ============ Mood Check-in Queries ============

export async function createMoodCheckIn(
  userId: number,
  mood: number,
  emoji?: string,
  notes?: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(moodCheckIns).values({
    userId,
    mood,
    emoji,
    notes,
  });

  return result;
}

export async function getMoodHistory(userId: number, days: number = 30) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(moodCheckIns)
    .where(eq(moodCheckIns.userId, userId))
    .orderBy(desc(moodCheckIns.timestamp))
    .limit(days);

  return result;
}

// ============ Wellness Session Queries ============

export async function createWellnessSession(
  userId: number,
  title: string,
  content: string,
  duration: number,
  topicId?: number,
  moodContext?: number,
  isProactive?: boolean
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(wellnessSessions).values({
    userId,
    title,
    content,
    duration,
    topicId,
    moodContext,
    isProactive: isProactive ? 1 : 0,
  });

  return result;
}

export async function getSessionHistory(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(wellnessSessions)
    .where(eq(wellnessSessions.userId, userId))
    .orderBy(desc(wellnessSessions.createdAt))
    .limit(limit);

  return result;
}

// ============ Session History Tracking ============

export async function recordSessionCompletion(
  userId: number,
  sessionId: number,
  completed: boolean,
  completionPercentage: number = 100,
  rating?: number
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(sessionHistory).values({
    userId,
    sessionId,
    completed: completed ? 1 : 0,
    completionPercentage,
    rating,
    completedAt: completed ? new Date() : null,
  });

  return result;
}

// ============ Wellness Topics ============

export async function getWellnessTopics() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(wellnessTopics);

  return result;
}

export async function getTopicsByCategory(category: "stress" | "focus" | "sleep" | "relationships" | "burnout") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(wellnessTopics)
    .where(eq(wellnessTopics.category, category));

  return result;
}
