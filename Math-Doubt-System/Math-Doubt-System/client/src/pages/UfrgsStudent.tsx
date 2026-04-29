import { useState } from "react";
import { Layout } from "@/components/layout";
import { useUfrgsQuestions, type UfrgsQuestion } from "@/hooks/use-ufrgs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookOpen, CheckCircle2, XCircle, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LETTERS = ["A", "B", "C", "D", "E"] as const;

function getAlternativeText(q: UfrgsQuestion, letter: string) {
  const map: Record<string, string> = {
    A: q.alternativeA, B: q.alternativeB, C: q.alternativeC,
    D: q.alternativeD, E: q.alternativeE,
  };
  return map[letter] ?? "";
}

function QuestionView({ question }: { question: UfrgsQuestion }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const correct = question.correctAlternative.toUpperCase();

  const getAltStyle = (letter: string) => {
    if (!confirmed) return selected === letter
      ? "border-blue-400 bg-blue-50 ring-2 ring-blue-300 cursor-pointer"
      : "border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer";
    if (letter === correct) return "border-green-400 bg-green-50 ring-2 ring-green-300";
    if (letter === selected) return "border-red-400 bg-red-50 ring-2 ring-red-300";
    return "border-slate-200 bg-slate-50 opacity-50";
  };

  const getCircleStyle = (letter: string) => {
    if (!confirmed) return selected === letter
      ? "border-blue-500 bg-blue-500 text-white"
      : "border-slate-300 bg-white text-slate-700";
    if (letter === correct) return "border-green-500 bg-green-500 text-white";
    if (letter === selected) return "border-red-500 bg-red-500 text-white";
    return "border-slate-300 bg-white text-slate-400";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden"
    >
      <div className="p-6 md:p-8">
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-100 mb-3">
            <FileText className="w-3.5 h-3.5" />
            UFRGS · {question.year}
          </span>
          <h2 className="text-2xl font-bold text-slate-900">
            Questão {question.number} — UFRGS {question.year}
          </h2>
        </div>

        {question.context && (
          <div className="mb-6 bg-slate-50 p-5 rounded-xl border border-slate-100 text-slate-700 whitespace-pre-wrap">
            {question.context}
          </div>
        )}

        {question.imageUrl && (
          <div className="mb-6">
            <img src={question.imageUrl} alt="Imagem da questão"
              className="rounded-lg border border-slate-200 max-w-md mx-auto w-full h-auto" />
          </div>
        )}

        <p className="mb-4 text-slate-800 font-medium whitespace-pre-wrap">{question.statement}</p>

        <div className="mb-6 flex flex-col gap-3">
          {LETTERS.map((letter) => (
            <div key={letter} onClick={() => !confirmed && setSelected(letter)}
              className={cn("flex items-start gap-3 p-4 rounded-xl border transition-all duration-200", getAltStyle(letter))}
            >
              <span className={cn("flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold", getCircleStyle(letter))}>
                {confirmed && letter === correct ? <CheckCircle2 className="w-4 h-4" /> :
                  confirmed && letter === selected && selected !== correct ? <XCircle className="w-4 h-4" /> : letter}
              </span>
              <span className="text-slate-700 pt-1">{getAlternativeText(question, letter)}</span>
            </div>
          ))}
        </div>

        {confirmed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className={cn("mb-6 p-4 rounded-xl flex items-center gap-3 font-semibold",
              selected === correct ? "bg-green-50 border border-green-200 text-green-700"
                : "bg-red-50 border border-red-200 text-red-700")}
          >
            {selected === correct
              ? <><CheckCircle2 className="w-5 h-5" /> Correto! Parabéns!</>
              : <><XCircle className="w-5 h-5" /> Errado. A resposta correta é a alternativa {correct}.</>}
          </motion.div>
        )}

        <div className="border-t border-slate-100 pt-6">
          {!confirmed ? (
            <Button onClick={() => selected && setConfirmed(true)} disabled={!selected}
              className="w-full py-6 rounded-xl font-bold text-lg bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40">
              Confirmar Resposta
            </Button>
          ) : (
            <Button onClick={() => { setSelected(null); setConfirmed(false); }} variant="outline"
              className="w-full py-6 rounded-xl font-bold text-lg">
              Tentar Novamente
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function UfrgsStudentPage() {
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>("");
  const { data: questions = [], isLoading } = useUfrgsQuestions(selectedYear ? parseInt(selectedYear) : undefined);
  const years = [...new Set(questions.map(q => q.year))].sort((a, b) => b - a);
  const filtered = selectedYear ? questions.filter(q => q.year === parseInt(selectedYear)) : [];
  const selectedQuestion = filtered.find(q => String(q.id) === selectedId);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-slate-900">Questões UFRGS</h1>
          <p className="text-slate-600">Selecione o ano e a questão para praticar.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Ano</label>
            <Select onValueChange={(v) => { setSelectedYear(v); setSelectedId(""); }}>
              <SelectTrigger className="h-12"><SelectValue placeholder="Selecione o ano..." /></SelectTrigger>
              <SelectContent className="bg-white">
                {years.map(y => <SelectItem key={y} value={String(y)}>UFRGS {y}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Questão</label>
            <Select disabled={!selectedYear || isLoading} onValueChange={setSelectedId} value={selectedId}>
              <SelectTrigger className="h-12"><SelectValue placeholder="Escolha a questão..." /></SelectTrigger>
              <SelectContent className="bg-white">
                {filtered.map(q => (
                  <SelectItem key={q.id} value={String(q.id)}>Questão {q.number}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selectedQuestion ? (
            <QuestionView key={selectedQuestion.id} question={selectedQuestion} />
          ) : (
            <div className="text-center py-20 border-2 border-dashed rounded-2xl">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-400">Selecione um ano e uma questão.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}