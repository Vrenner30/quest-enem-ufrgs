import { useState } from "react";
import { Layout } from "@/components/layout";
import { RankingTable } from "@/components/ranking-table";
import { useTickets, useEnemQuestion } from "@/hooks/use-tickets";
import { QuestionCard } from "@/components/question-card";
import { Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TeacherPage() {
  const { data: tickets, isLoading, isError } = useTickets();
  const [selectedTicket, setSelectedTicket] = useState<{ year: number; index: number } | null>(null);

  const { data: selectedQuestion, isLoading: isLoadingQuestion } = useEnemQuestion(
    selectedTicket?.year ?? null,
    selectedTicket?.index ?? null
  );

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Painel do <span className="text-primary">Professor</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              Visualize em tempo real quais questões estão gerando mais dúvidas.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-sm font-medium text-slate-600">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Atualização em tempo real
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50">
            <div className="text-slate-500 text-sm font-medium mb-1">Total de Dúvidas</div>
            <div className="text-4xl font-bold text-slate-900">
              {isLoading ? "-" : tickets?.reduce((acc: number, t: any) => acc + t.votes, 0) || 0}
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50">
            <div className="text-slate-500 text-sm font-medium mb-1">Questões Registradas</div>
            <div className="text-4xl font-bold text-primary">
              {isLoading ? "-" : tickets?.length || 0}
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary to-primary/80 p-6 rounded-2xl shadow-lg text-white">
            <div className="text-white/80 text-sm font-medium mb-1">Questão #1 do Ranking</div>
            <div className="text-2xl font-bold truncate">
              {isLoading ? "-" : tickets?.sort((a: any, b: any) => b.votes - a.votes)[0]?.questionId || "Nenhuma"}
            </div>
          </div>
        </div>

        {/* Tabela */}
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-500">
            <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
            <p>Calculando ranking...</p>
          </div>
        ) : isError ? (
          <div className="p-8 bg-red-50 text-red-800 rounded-2xl text-center border border-red-100">
            Erro ao carregar dados do ranking.
          </div>
        ) : (
          <RankingTable
            tickets={tickets || []}
            onSelectTicket={(year, index) => setSelectedTicket({ year, index })}
          />
        )}
      </div>

      {/* Modal da questão */}
      <AnimatePresence>
        {selectedTicket && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 md:p-8 overflow-y-auto"
            onClick={() => setSelectedTicket(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="w-full max-w-3xl my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Botão fechar */}
              <div className="flex justify-end mb-2">
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="bg-white rounded-full p-2 shadow-lg hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>

              {isLoadingQuestion ? (
                <div className="bg-white rounded-2xl p-20 flex flex-col items-center justify-center">
                  <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
                  <p className="text-slate-500">Carregando questão...</p>
                </div>
              ) : selectedQuestion ? (
                <QuestionCard
                  question={selectedQuestion}
                  onVote={() => {}}
                  isPending={false}
                  teacherMode
                />
              ) : (
                <div className="bg-white rounded-2xl p-12 text-center text-slate-500">
                  Questão não encontrada.
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}