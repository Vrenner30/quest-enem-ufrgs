import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface UfrgsQuestion {
  id: number;
  year: number;
  number: number;
  context: string | null;
  statement: string;
  alternativeA: string;
  alternativeB: string;
  alternativeC: string;
  alternativeD: string;
  alternativeE: string;
  correctAlternative: string;
  imageUrl: string | null;
  createdAt: string | null;
}

export interface InsertUfrgsQuestion {
  year: number;
  number: number;
  context?: string;
  statement: string;
  alternativeA: string;
  alternativeB: string;
  alternativeC: string;
  alternativeD: string;
  alternativeE: string;
  correctAlternative: string;
  imageUrl?: string;
}

export function useUfrgsQuestions(year?: number) {
  return useQuery({
    queryKey: ["ufrgs-questions", year],
    queryFn: async () => {
      const url = year ? `/api/ufrgs/questions?year=${year}` : "/api/ufrgs/questions";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Erro ao buscar questões");
      return await res.json() as UfrgsQuestion[];
    },
  });
}

export function useCreateUfrgsQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertUfrgsQuestion) => {
      const res = await fetch("/api/ufrgs/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Erro ao cadastrar");
      }
      return await res.json() as UfrgsQuestion;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ufrgs-questions"] });
    },
  });
}

export function useDeleteUfrgsQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/ufrgs/questions/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erro ao deletar");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ufrgs-questions"] });
    },
  });
}