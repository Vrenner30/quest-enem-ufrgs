import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const tickets = pgTable("tickets", {
  id: serial("id").primaryKey(),
  examYear: integer("exam_year").notNull(),
  questionId: text("question_id").notNull(), // ID from the external API
  title: text("title").notNull(), // Storing a snippet or title for easier display
  votes: integer("votes").default(1).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTicketSchema = createInsertSchema(tickets).pick({
  examYear: true,
  questionId: true,
  title: true,
});

export type Ticket = typeof tickets.$inferSelect;
export type InsertTicket = z.infer<typeof insertTicketSchema>;
