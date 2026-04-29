import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertTicket, type Ticket } from "@shared/routes";

export function useTickets() {
  return useQuery({
    queryKey: [api.tickets.list.path],
    queryFn: async () => {
      const res = await fetch(api.tickets.list.path);
      if (!res.ok) throw new Error("Failed to fetch tickets");
      return api.tickets.list.responses[200].parse(await res.json());
    },
  });
}

export function useVoteTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertTicket) => {
      const res = await fetch(api.tickets.vote.path, {
        method: api.tickets.vote.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to submit vote");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.tickets.list.path] });
    },
  });
}

export interface EnemQuestion {
  id: string;
  index: number;
  title: string;
  context: string | null;
  discipline: string;
  year: number;
  files: Array<{ url: string }>;
  alternatives: Array<{ letter: string; text: string | null; file?: string | null }>;
  alternativesIntroduction?: string;
  correctAlternative?: string;
}

export function useEnemQuestions(year: number | null) {
  return useQuery({
    queryKey: ["enem-questions", year],
    queryFn: async () => {
      if (!year) return [];
      const res = await fetch(`/api/proxy/questions/${year}`);
      if (!res.ok) throw new Error("Failed to fetch questions");
      return await res.json() as EnemQuestion[];
    },
    enabled: !!year,
    staleTime: 1000 * 60 * 60,
  });
}

// Hook para buscar questão individual (usado pelo professor)
export function useEnemQuestion(year: number | null, index: number | null) {
  return useQuery({
    queryKey: ["enem-question", year, index],
    queryFn: async () => {
      if (!year || !index) return null;
      const res = await fetch(`/api/proxy/questions/${year}/${index}`);
      if (!res.ok) throw new Error("Failed to fetch question");
      return await res.json() as EnemQuestion;
    },
    enabled: !!year && !!index,
    staleTime: 1000 * 60 * 60,
  });
}