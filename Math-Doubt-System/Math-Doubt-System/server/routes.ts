import type { Express } from "express";

export async function registerRoutes(app: Express): Promise<void> {
  // Lista questões de matemática do ano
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

      const mathQuestions = allQuestions.filter(
        (q: any) => q.discipline === "matematica"
      );

      console.log(`Total: ${allQuestions.length}, Matematica: ${mathQuestions.length}`);
      res.json(mathQuestions);
    } catch (error) {
      console.error("Erro no proxy:", error);
      res.status(500).json({ message: "Falha ao buscar questoes" });
    }
  });

  // Busca questão individual pelo index
  app.get("/api/proxy/questions/:year/:index", async (req, res) => {
    const year = req.params.year.replace(/\D/g, "");
    const index = req.params.index.replace(/\D/g, "");
    try {
      const apiUrl = `https://api.enem.dev/v1/exams/${year}/questions/${index}`;
      const apiResponse = await fetch(apiUrl);
      if (!apiResponse.ok) {
        return res.status(404).json({ message: "Questão não encontrada" });
      }
      const data = await apiResponse.json();
      res.json(data);
    } catch (error) {
      console.error("Erro no proxy:", error);
      res.status(500).json({ message: "Falha ao buscar questão" });
    }
  });
}