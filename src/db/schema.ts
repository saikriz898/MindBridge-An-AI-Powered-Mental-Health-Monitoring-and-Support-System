import {
  pgTable,
  text,
  timestamp,
  integer,
  jsonb,
  boolean,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  password: text("password"),
  image: text("image"),
  age: integer("age"),
  gender: text("gender"),
  occupation: text("occupation"),
  goals: text("goals").array(),
  anonymousMode: boolean("anonymous_mode").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const assessments = pgTable("assessments", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  type: varchar("type", { length: 10 }).notNull(), // PHQ9, GAD7, PSS
  answers: jsonb("answers").notNull(),
  totalScore: integer("total_score").notNull(),
  severity: varchar("severity", { length: 20 }).notNull(), // minimal, mild, moderate, severe
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const moodLogs = pgTable("mood_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  moodScore: integer("mood_score").notNull(), // 1-10
  emotions: text("emotions").array().notNull(),
  sleepHours: integer("sleep_hours"),
  energyLevel: varchar("energy_level", { length: 10 }), // Low, Medium, High
  socialActivity: varchar("social_activity", { length: 10 }), // None, Light, Active
  triggers: text("triggers").array(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const journalEntries = pgTable("journal_entries", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  content: text("content").notNull(),
  sentimentScore: integer("sentiment_score"),
  sentimentLabel: varchar("sentiment_label", { length: 10 }), // positive, neutral, negative
  aiSummary: text("ai_summary"),
  moodTag: text("mood_tag"),
  isPrivate: boolean("is_private").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const aiConversations = pgTable("ai_conversations", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  messages: jsonb("messages").notNull(), // Array of {role, content, timestamp}
  sessionType: varchar("session_type", { length: 20 }).notNull(), // check_in, crisis, journal, general
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const resources = pgTable("resources", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  category: varchar("category", { length: 20 }).notNull(), // anxiety, depression, stress, sleep, general
  type: varchar("type", { length: 20 }).notNull(), // article, exercise, meditation
  content: text("content").notNull(),
  readTime: text("read_time"),
  bookmarkedBy: text("bookmarked_by").array(), // Array of user IDs
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const notifications = pgTable("notifications", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  type: text("type").notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  scheduledAt: timestamp("scheduled_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const therapists = pgTable("therapists", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  specialization: text("specialization").array().notNull(),
  bio: text("bio").notNull(),
  imageUrl: text("image_url"),
  rating: integer("rating"),
  location: text("location"),
  availability: jsonb("availability"),
  calendarLink: text("calendar_link"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const userRelations = relations(users, ({ many }) => ({
  assessments: many(assessments),
  moodLogs: many(moodLogs),
  journalEntries: many(journalEntries),
  aiConversations: many(aiConversations),
  notifications: many(notifications),
}));

export const assessmentRelations = relations(assessments, ({ one }) => ({
  user: one(users, { fields: [assessments.userId], references: [users.id] }),
}));

export const moodLogRelations = relations(moodLogs, ({ one }) => ({
  user: one(users, { fields: [moodLogs.userId], references: [users.id] }),
}));

export const journalEntryRelations = relations(journalEntries, ({ one }) => ({
  user: one(users, { fields: [journalEntries.userId], references: [users.id] }),
}));

export const aiConversationRelations = relations(aiConversations, ({ one }) => ({
  user: one(users, { fields: [aiConversations.userId], references: [users.id] }),
}));

export const notificationRelations = relations(notifications, ({ one }) => ({
  user: one(users, { fields: [notifications.userId], references: [users.id] }),
}));
