import { db } from "./db";
import { tickets } from "@shared/schema";
import { count } from "drizzle-orm";

async function fetchQuestions(year: number) {
  try {
    const res = await fetch(`https://api.enem.dev/v1/exams/${year}/questions`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.questions || [];
  } catch (e) {
    console.error("Failed to fetch questions for seeding:", e);
    return [];
  }
}

export async function seed() {
  try {
    // Check if we have any tickets
    const [existing] = await db.select({ count: count() }).from(tickets);
    if (existing.count > 0) {
      console.log("Database already seeded");
      return;
    }

    console.log("Seeding database...");

    // Fetch 2023 questions
    let questions = await fetchQuestions(2023);
    let mathQuestions = questions.filter((q: any) => q.discipline === "matematica");
    
    if (mathQuestions.length === 0) {
      console.log("No math questions found from API. Seeding with dummy data.");
      // Create dummy math questions for seeding
      mathQuestions = Array.from({ length: 5 }).map((_, i) => ({
        id: `2023136${i}`,
        title: `Questão ${136 + i} - Matemática (2023)`,
        discipline: "matematica"
      }));
    }

    // Pick top 5 math questions to seed votes for
    const topQuestions = mathQuestions.slice(0, 5);
    
    const seedData = topQuestions.map((q: any, index: number) => ({
      examYear: 2023,
      questionId: String(q.id),
      title: q.title || `Questão ${q.index || index + 1}`,
      votes: Math.floor(Math.random() * 50) + 1, // Random votes between 1 and 50
    }));

    // Sort by votesdesc to make it look like a ranking
    seedData.sort((a: any, b: any) => b.votes - a.votes);

    await db.insert(tickets).values(seedData);
    console.log("Seeded " + seedData.length + " tickets.");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
