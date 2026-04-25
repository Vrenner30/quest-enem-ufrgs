import { useState } from "react";
import { useEnemQuestions, useVoteTicket } from "@/hooks/use-tickets";
import { Layout } from "@/components/layout";
import { QuestionCard } from "@/components/question-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, BookOpen, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function StudentPage() {
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>("");
  const { toast } = useToast();

  const {
    data,
    isLoading: isLoadingQuestions,
    isError,
  } = useEnemQuestions(selectedYear ? parseInt(selectedYear) : null);

  const questionsRaw = Array.isArray(data)
    ? data
    : Array.isArray(data?.questions)
    ? data.questions
    : [];

  const questions = questionsRaw
    .filter((q: any) => q.discipline === "matematica")
    .filter(
      (value: any, index: number, self: any[]) =>
        index === self.findIndex((t: any) => t.index === value.index)
    );

  const selectedQuestion = questions.find(
    (q: any) => String(q.index) === String(selectedQuestionId)
  );

  const voteMutation = useVoteTicket();

  const handleVote = () => {
    if (!selectedQuestion) return;

    voteMutation.mutate(
      {
        examYear: parseInt(selectedYear),
        questionId: selectedQuestion.index,
        title: `Questão ${selectedQuestion.index} - Matemática (${selectedYear})`,
      },
      {
        onSuccess: () => {
          toast({
            title: "Dúvida registrada!",
            description: "O professor analisará sua dificuldade.",
          });
        },
        onError: () => {
          toast({
            title: "Erro ao registrar",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center md:text-left space-y-4">
          <h1 className="text-4xl font-bold text-slate-900">
            Dúvidas de Matemática
          </h1>
          <p className="text-slate-600">
            Selecione o ano do ENEM para visualizar as questões de matemática.
          </p>
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Ano */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">
              Ano do ENEM
            </label>
            <Select
              onValueChange={(val) => {
                setSelectedYear(val);
                setSelectedQuestionId("");
              }}
            >
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Selecione o ano..." />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="2022">ENEM 2022</SelectItem>
                <SelectItem value="2021">ENEM 2021</SelectItem>
                <SelectItem value="2020">ENEM 2020</SelectItem>
                <SelectItem value="2019">ENEM 2019</SelectItem>
                <SelectItem value="2018">ENEM 2018</SelectItem>
                <SelectItem value="2017">ENEM 2017</SelectItem>
                <SelectItem value="2016">ENEM 2016</SelectItem>
                <SelectItem value="2015">ENEM 2015</SelectItem>
                <SelectItem value="2014">ENEM 2014</SelectItem>
                <SelectItem value="2013">ENEM 2013</SelectItem>
                <SelectItem value="2012">ENEM 2012</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Questão */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">
              Questão de Matemática
            </label>
            <Select
              disabled={!selectedYear || isLoadingQuestions}
              onValueChange={setSelectedQuestionId}
              value={selectedQuestionId}
            >
              <SelectTrigger className="h-12">
                {isLoadingQuestions ? (
                  <Loader2 className="animate-spin w-4 h-4" />
                ) : (
                  <SelectValue placeholder="Escolha a questão..." />
                )}
              </SelectTrigger>
              <SelectContent className="bg-white">
                {questions.length > 0 ? (
                  questions.map((q: any) => (
                    <SelectItem key={q.index} value={String(q.index)}>
                      Questão {q.index}
                    </SelectItem>
                  ))
                ) : (
                  <div className="p-2 text-sm text-gray-500">
                    Nenhuma questão de matemática encontrada.
                  </div>
                )}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Conteúdo Dinâmico */}
        <AnimatePresence mode="wait">
          {isError && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-50 border border-red-200 rounded-xl p-6 text-center"
            >
              <AlertCircle className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <p className="font-semibold text-red-700">
                Erro ao carregar questões.
              </p>
            </motion.div>
          )}

          {selectedQuestion ? (
            <motion.div
              key={selectedQuestion.index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <QuestionCard
                question={selectedQuestion}
                onVote={handleVote}
                isPending={voteMutation.isPending}
              />
            </motion.div>
          ) : (
            !isLoadingQuestions &&
            !isError && (
              <div className="text-center py-20 border-2 border-dashed rounded-2xl">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-400">
                  Selecione um ano e uma questão de matemática.
                </p>
              </div>
            )
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}