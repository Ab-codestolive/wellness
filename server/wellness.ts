import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import {
  createMoodCheckIn,
  getMoodHistory,
  getOrCreateUserProfile,
  updateUserProfile,
  createWellnessSession,
  getSessionHistory,
  recordSessionCompletion,
  getWellnessTopics,
  getTopicsByCategory,
} from "./db";
import { invokeLLM } from "./_core/llm";
import { TRPCError } from "@trpc/server";

/**
 * Wellness router - handles all wellness-related operations
 */
export const wellnessRouter = router({
  // ============ User Profile ============

  profile: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      try {
        const profile = await getOrCreateUserProfile(ctx.user.id);
        return profile;
      } catch (error) {
        console.error("Error fetching user profile:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch profile",
        });
      }
    }),

    update: protectedProcedure
      .input(
        z.object({
          language: z.enum(["en", "am"]).optional(),
          preferredSessionLength: z.number().min(3).max(7).optional(),
          wellnessGoals: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        try {
          await updateUserProfile(ctx.user.id, input);
          return { success: true };
        } catch (error) {
          console.error("Error updating profile:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to update profile",
          });
        }
      }),
  }),

  // ============ Mood Check-in ============

  mood: router({
    submit: protectedProcedure
      .input(
        z.object({
          mood: z.number().min(1).max(5),
          emoji: z.string().optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        try {
          await createMoodCheckIn(
            ctx.user.id,
            input.mood,
            input.emoji,
            input.notes
          );
          return { success: true };
        } catch (error) {
          console.error("Error submitting mood:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to submit mood",
          });
        }
      }),

    history: protectedProcedure
      .input(z.object({ days: z.number().min(1).max(365).default(30) }))
      .query(async ({ ctx, input }) => {
        try {
          const history = await getMoodHistory(ctx.user.id, input.days);
          return history;
        } catch (error) {
          console.error("Error fetching mood history:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to fetch mood history",
          });
        }
      }),

    getTrends: protectedProcedure.query(async ({ ctx }) => {
      try {
        const history = await getMoodHistory(ctx.user.id, 30);

        if (history.length === 0) {
          return {
            averageMood: 3,
            trend: "stable",
            dataPoints: [],
          };
        }

        const moods = history.map((h) => h.mood);
        const averageMood = moods.reduce((a, b) => a + b, 0) / moods.length;

        // Calculate trend (simple linear regression)
        const firstHalf = moods.slice(0, Math.floor(moods.length / 2));
        const secondHalf = moods.slice(Math.floor(moods.length / 2));
        const firstAvg =
          firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
        const secondAvg =
          secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;

        let trend: "improving" | "declining" | "stable" = "stable";
        if (secondAvg > firstAvg + 0.5) trend = "improving";
        else if (secondAvg < firstAvg - 0.5) trend = "declining";

        return {
          averageMood: Math.round(averageMood * 10) / 10,
          trend,
          dataPoints: history.reverse().map((h) => ({
            date: h.timestamp.toISOString().split("T")[0],
            mood: h.mood,
          })),
        };
      } catch (error) {
        console.error("Error calculating mood trends:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to calculate trends",
        });
      }
    }),
  }),

  // ============ Wellness Sessions ============

  session: router({
    generate: protectedProcedure
      .input(
        z.object({
          topicId: z.number().optional(),
          category: z
            .enum(["stress", "focus", "sleep", "relationships", "burnout"])
            .optional(),
          currentMood: z.number().min(1).max(5).optional(),
          language: z.enum(["en", "am"]).default("en"),
        })
      )
      .mutation(async ({ ctx, input }) => {
        try {
          const profile = await getOrCreateUserProfile(ctx.user.id);
          const sessionLength = profile.preferredSessionLength || 5;

          // Build prompt for LLM
          const categoryText = input.category || "general wellness";
          const moodContext =
            input.currentMood === 1
              ? "very stressed"
              : input.currentMood === 2
                ? "stressed"
                : input.currentMood === 3
                  ? "neutral"
                  : input.currentMood === 4
                    ? "good"
                    : "excellent";

          const prompt = `Generate a personalized ${sessionLength}-minute wellness coaching session about ${categoryText}. 
The user is currently feeling ${moodContext}. 
Create a soothing, encouraging coaching session that includes:
1. A warm greeting
2. Breathing or grounding exercise (1-2 minutes)
3. Main coaching content (2-3 minutes)
4. Positive affirmation and closing (1 minute)

Language: ${input.language === "am" ? "Amharic" : "English"}
Format the response as a clear, readable coaching script.`;

          const response = await invokeLLM({
            messages: [
              {
                role: "system",
                content:
                  "You are a compassionate wellness coach creating personalized coaching sessions. Be warm, encouraging, and practical.",
              },
              {
                role: "user",
                content: prompt,
              },
            ],
          });

          const content =
            response.choices[0]?.message.content || "Session content";

          // Create session in database
          const sessionResult = await createWellnessSession(
            ctx.user.id,
            `${categoryText.charAt(0).toUpperCase() + categoryText.slice(1)} Session`,
            String(content),
            sessionLength * 60, // Convert to seconds
            input.topicId,
            input.currentMood,
            false
          );

          return {
            success: true,
            content,
            duration: sessionLength * 60,
          };
        } catch (error) {
          console.error("Error generating session:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to generate session",
          });
        }
      }),

    history: protectedProcedure
      .input(z.object({ limit: z.number().min(1).max(100).default(50) }))
      .query(async ({ ctx, input }) => {
        try {
          const sessions = await getSessionHistory(ctx.user.id, input.limit);
          return sessions;
        } catch (error) {
          console.error("Error fetching session history:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to fetch session history",
          });
        }
      }),

    recordCompletion: protectedProcedure
      .input(
        z.object({
          sessionId: z.number(),
          completed: z.boolean(),
          completionPercentage: z.number().min(0).max(100),
          rating: z.number().min(1).max(5).optional(),
          feedback: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        try {
          await recordSessionCompletion(
            ctx.user.id,
            input.sessionId,
            input.completed,
            input.completionPercentage,
            input.rating
          );
          return { success: true };
        } catch (error) {
          console.error("Error recording session completion:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to record completion",
          });
        }
      }),
  }),

  // ============ Wellness Topics/Library ============

  topics: router({
    list: publicProcedure.query(async () => {
      try {
        const topics = await getWellnessTopics();
        return topics;
      } catch (error) {
        console.error("Error fetching topics:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch topics",
        });
      }
    }),

    byCategory: publicProcedure
      .input(
        z.object({
          category: z.enum([
            "stress",
            "focus",
            "sleep",
            "relationships",
            "burnout",
          ]),
        })
      )
      .query(async ({ input }) => {
        try {
          const topics = await getTopicsByCategory(input.category);
          return topics;
        } catch (error) {
          console.error("Error fetching topics by category:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to fetch topics",
          });
        }
      }),
  }),

  // ============ Proactive Session Suggestions ============

  suggestions: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      try {
        const history = await getMoodHistory(ctx.user.id, 7);
        const recentMoods = history.map((h) => h.mood);
        const avgMood =
          recentMoods.length > 0
            ? recentMoods.reduce((a, b) => a + b, 0) / recentMoods.length
            : 3;

        // Suggest a category based on recent mood
        let suggestedCategory = "focus";
        if (avgMood <= 2) suggestedCategory = "stress";
        else if (avgMood <= 3) suggestedCategory = "burnout";
        else if (avgMood >= 4.5) suggestedCategory = "sleep";

        return {
          suggestedCategory,
          avgMood: Math.round(avgMood * 10) / 10,
          message:
            avgMood < 3
              ? "You seem to be having a tough week. A stress session might help."
              : "Keep up the great work! Try a focus session to stay sharp.",
        };
      } catch (error) {
        console.error("Error generating suggestions:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to generate suggestions",
        });
      }
    }),
  }),

  // ============ Admin Statistics (anonymized) ============

  adminStats: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      try {
        const history = await getSessionHistory(ctx.user.id, 100);
        const moodHistory = await getMoodHistory(ctx.user.id, 30);

        const totalSessions = history.length;
        const avgMood =
          moodHistory.length > 0
            ? moodHistory.reduce((s, m) => s + m.mood, 0) / moodHistory.length
            : 0;

        // Category breakdown
        const categoryCount: Record<string, number> = {};
        history.forEach((s) => {
          const cat = s.title?.split(" ")[0]?.toLowerCase() ?? "other";
          categoryCount[cat] = (categoryCount[cat] ?? 0) + 1;
        });

        return {
          totalSessions,
          avgMood: Math.round(avgMood * 10) / 10,
          categoryBreakdown: Object.entries(categoryCount).map(
            ([name, count]) => ({ name, count })
          ),
        };
      } catch (error) {
        console.error("Error fetching admin stats:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch admin stats",
        });
      }
    }),
  }),
});

// (appended below existing exports)
