import type { Express } from "express";
import { db } from "./db";
import { ufrgsQuestions, insertUfrgsQuestionSchema, tickets, insertTicketSchema } from "../shared/schema";
import { eq, and } from "drizzle-orm";

export async function registerRoutes(app: Express): Promise<void> {

  // ============================================
  // Proxy ENEM
  // ============================================

  app.get("/api/proxy/questions/:year", async (req, res) => {
    const year = req.params.year.replace(/\D/g, "");
    try {
      const allQuestions: any[] = [];
      let offset = 0;
      const limit = 50;
      while (true) {
        const apiUrl = `https://api.enem.dev/v1/exams/${year}/questions?limit=${limit}&offset=${offset}`;
        const apiResponse = await fetch(apiUrl);
        if (!apiResponse.ok) break;
        const data = await apiResponse.json();
        allQuestions.push(...(data.questions || []));
        if (!data.metadata?.hasMore) break;
        offset += limit;
      }
      const mathQuestions = allQuestions.filter((q: any) => q.discipline === "matematica");
      res.json(mathQuestions);
    } catch (error) {
      res.status(500).json({ message: "Falha ao buscar questoes" });
    }
  });

  app.get("/api/proxy/questions/:year/:index", async (req, res) => {
    const year = req.params.year.replace(/\D/g, "");
    const index = req.params.index.replace(/\D/g, "");
    try {
      const apiUrl = `https://api.enem.dev/v1/exams/${year}/questions/${index}`;
      const apiResponse = await fetch(apiUrl);
      if (!apiResponse.ok) return res.status(404).json({ message: "Questão não encontrada" });
      const data = await apiResponse.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: "Falha ao buscar questão" });
    }
  });

  // ============================================
  // Tickets
  // ============================================

  app.get("/api/tickets", async (req, res) => {
    try {
      const allTickets = await db.select().from(tickets);
      res.json(allTickets);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar tickets" });
    }
  });

  app.post("/api/tickets/vote", async (req, res) => {
    try {
      const parsed = insertTicketSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ message: "Dados inválidos" });

      const existing = await db.select().from(tickets).where(
        and(
          eq(tickets.questionId, String(parsed.data.questionId)),
          eq(tickets.examYear, parsed.data.examYear)
        )
      );

      if (existing.length > 0) {
        const [updated] = await db.update(tickets)
          .set({ votes: existing[0].votes + 1 })
          .where(eq(tickets.id, existing[0].id))
          .returning();
        return res.json(updated);
      }

      const [created] = await db.insert(tickets).values(parsed.data).returning();
      res.status(201).json(created);
    } catch (error) {
      res.status(500).json({ message: "Erro ao registrar voto" });
    }
  });

  // ============================================
  // UFRGS Questions
  // ============================================

  app.get("/api/ufrgs/questions", async (req, res) => {
    try {
      const year = req.query.year ? parseInt(req.query.year as string) : undefined;
      const questions = year
        ? await db.select().from(ufrgsQuestions).where(eq(ufrgsQuestions.year, year))
        : await db.select().from(ufrgsQuestions);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar questões da UFRGS" });
    }
  });

  app.post("/api/ufrgs/questions", async (req, res) => {
    try {
      const parsed = insertUfrgsQuestionSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }
      const [created] = await db.insert(ufrgsQuestions).values(parsed.data).returning();
      res.status(201).json(created);
    } catch (error) {
      res.status(500).json({ message: "Erro ao cadastrar questão" });
    }
  });

  app.delete("/api/ufrgs/questions/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await db.delete(ufrgsQuestions).where(eq(ufrgsQuestions.id, id));
      res.json({ message: "Questão deletada" });
    } catch (error) {
      res.status(500).json({ message: "Erro ao deletar questão" });
    }
  });
}