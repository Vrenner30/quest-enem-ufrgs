import { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, CheckCircle2, FileText, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type EnemQuestion } from "@/hooks/use-tickets";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

interface QuestionCardProps {
  question: EnemQuestion;
  onVote: () => void;
  isPending: boolean;
  hasVoted?: boolean;
  teacherMode?: boolean;
}

export function QuestionCard({ question, onVote, isPending, hasVoted, teacherMode }: QuestionCardProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const correct = (question as any).correctAlternative;

  const handleConfirm = () => {
    if (selected) setConfirmed(true);
  };

  const handleReset = () => {
    setSelected(null);
    setConfirmed(false);
  };

  const getAlternativeStyle = (letter: string) => {
    if (!confirmed) {
      return selected === letter
        ? "border-blue-400 bg-blue-50 ring-2 ring-blue-300"
        : "border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer";
    }
    if (letter === correct) return "border-green-400 bg-green-50 ring-2 ring-green-300";
    if (letter === selected) return "border-red-400 bg-red-50 ring-2 ring-red-300";
    return "border-slate-200 bg-slate-50 opacity-50";
  };

  const getCircleStyle = (letter: string) => {
    if (!confirmed) {
      return selected === letter
        ? "border-blue-500 bg-blue-500 text-white"
        : "border-slate-300 bg-white text-slate-700";
    }
    if (letter === correct) return "border-green-500 bg-green-500 text-white";
    if (letter === selected) return "border-red-500 bg-red-500 text-white";
    return "border-slate-300 bg-white text-slate-400";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
    >
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 mb-3">
            <FileText className="w-3.5 h-3.5" />
            Matemática · {question.year}
          </span>
          <h2 className="text-2xl font-bold text-slate-900 leading-tight">
            {question.title || `Questão de Matemática (${question.year})`}
          </h2>
        </div>

        {/* Contexto */}
{question.context && (
  <div className="prose prose-slate max-w-none mb-6 bg-slate-50/50 p-6 rounded-xl border border-slate-100">
    <ReactMarkdown
      components={{
        img: ({ src, alt }) => (
          <img
            src={src}
            alt={alt}
            className="inline-block max-h-12 max-w-xs object-contain align-middle my-1"
          />
        ),
      }}
    >
      {question.context}
    </ReactMarkdown>
  </div>
)}

        {/* Imagens extras (files) */}
{question.files && question.files.length > 0 && (
  <div className="mb-6 grid gap-4">
    {(question.files as any[])
      .filter((file) => {
        const url = typeof file === "string" ? file : file?.url;
        return url && url !== "undefined";
      })
      .map((file, idx) => {
        const url = typeof file === "string" ? file : file?.url;
        return (
          <img
            key={idx}
            src={url}
            alt={`Figura ${idx + 1}`}
            className="rounded-lg border border-slate-200 shadow-sm max-w-md h-auto mx-auto"
          />
        );
      })}
  </div>
)}

        {/* Enunciado das alternativas */}
        {(question as any).alternativesIntroduction && (
          <p className="mb-4 text-slate-700 font-medium">
            {(question as any).alternativesIntroduction}
          </p>
        )}

        {/* Alternativas */}
        {question.alternatives && question.alternatives.length > 0 && (
          <div className="mb-6 flex flex-col gap-3">
            {question.alternatives.map((alt) => (
              <div
                key={alt.letter}
                onClick={() => !confirmed && setSelected(alt.letter)}
                className={cn(
                  "flex items-start gap-3 p-4 rounded-xl border transition-all duration-200",
                  getAlternativeStyle(alt.letter)
                )}
              >
                <span className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-200",
                  getCircleStyle(alt.letter)
                )}>
                  {confirmed && alt.letter === correct ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : confirmed && alt.letter === selected && selected !== correct ? (
                    <XCircle className="w-4 h-4" />
                  ) : (
                    alt.letter
                  )}
                </span>

                {/* Imagem ou texto da alternativa */}
                {(alt as any).file ? (
                  <img
                    src={(alt as any).file}
                    alt={`Alternativa ${alt.letter}`}
                    className="max-h-16 object-contain"
                  />
                ) : (
                  <span className="text-slate-700 pt-1">{alt.text}</span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Feedback */}
        {confirmed && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "mb-6 p-4 rounded-xl flex items-center gap-3 font-semibold",
              selected === correct
                ? "bg-green-50 border border-green-200 text-green-700"
                : "bg-red-50 border border-red-200 text-red-700"
            )}
          >
            {selected === correct ? (
              <><CheckCircle2 className="w-5 h-5" /> Correto! Parabéns!</>
            ) : (
              <><XCircle className="w-5 h-5" /> Errado. A resposta correta é a alternativa {correct}.</>
            )}
          </motion.div>
        )}

        {/* Ações */}
        <div className="flex flex-col sm:flex-row gap-3 border-t border-slate-100 pt-6">
          {!confirmed ? (
            <Button
              onClick={handleConfirm}
              disabled={!selected}
              className="flex-1 py-6 rounded-xl font-bold text-lg bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-40"
            >
              Confirmar Resposta
            </Button>
          ) : (
            <Button
              onClick={handleReset}
              variant="outline"
              className="flex-1 py-6 rounded-xl font-bold text-lg"
            >
              Tentar Novamente
            </Button>
          )}

          {!teacherMode && (
            <Button
              onClick={onVote}
              disabled={isPending || hasVoted}
              className={cn(
                "flex-1 py-6 rounded-xl font-bold text-lg shadow-lg transition-all duration-300",
                hasVoted
                  ? "bg-green-100 text-green-700 hover:bg-green-100 shadow-none border border-green-200"
                  : "bg-accent hover:bg-accent/90 text-white"
              )}
            >
              {isPending ? "Registrando..." : hasVoted ? (
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  Dúvida Registrada
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5" />
                  Tenho dúvida
                </span>
              )}
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}