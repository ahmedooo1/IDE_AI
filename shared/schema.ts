import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Document schema for text editor
export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull().default("Sans titre"),
  content: text("content").notNull().default(""),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  updatedAt: true,
});

export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;

// AI command schema for processing requests
export const aiCommandSchema = z.object({
  command: z.string().min(1, "La commande ne peut pas être vide"),
  selectedText: z.string().optional(),
  fullContent: z.string(),
  documentId: z.string().optional(),
});

export type AICommand = z.infer<typeof aiCommandSchema>;

// AI response schema
export const aiResponseSchema = z.object({
  generatedText: z.string(),
  action: z.enum(["replace", "insert", "append"]).default("insert"),
});

export type AIResponse = z.infer<typeof aiResponseSchema>;

// Keep existing user schema for compatibility
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
