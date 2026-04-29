import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const tickets = sqliteTable("tickets", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  examYear: integer("exam_year").notNull(),
  questionId: text("question_id").notNull(),
  title: text("title").notNull(),
  votes: integer("votes").default(1).notNull(),
  createdAt: text("created_at").default(new Date().toISOString()),
});

export const insertTicketSchema = createInsertSchema(tickets).pick({
  examYear: true,
  questionId: true,
  title: true,
});

export type Ticket = typeof tickets.$inferSelect;
export type InsertTicket = z.infer<typeof insertTicketSchema>;

// ✅ Nova tabela UFRGS
export const ufrgsQuestions = sqliteTable("ufrgs_questions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  year: integer("year").notNull(),
  number: integer("number").notNull(),
  context: text("context"),
  statement: text("statement").notNull(),
  alternativeA: text("alternative_a").notNull(),
  alternativeB: text("alternative_b").notNull(),
  alternativeC: text("alternative_c").notNull(),
  alternativeD: text("alternative_d").notNull(),
  alternativeE: text("alternative_e").notNull(),
  correctAlternative: text("correct_alternative").notNull(),
  imageUrl: text("image_url"),
  createdAt: text("created_at").default(new Date().toISOString()),
});

export const insertUfrgsQuestionSchema = createInsertSchema(ufrgsQuestions).omit({
  id: true,
  createdAt: true,
});

export type UfrgsQuestion = typeof ufrgsQuestions.$inferSelect;
export type InsertUfrgsQuestion = z.infer<typeof insertUfrgsQuestionSchema>;