import { useState } from "react";
import { Layout } from "@/components/layout";
import { useUfrgsQuestions, useCreateUfrgsQuestion, useDeleteUfrgsQuestion } from "@/hooks/use-ufrgs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Plus, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const EMPTY_FORM = {
  year: "", number: "", context: "", statement: "",
  alternativeA: "", alternativeB: "", alternativeC: "",
  alternativeD: "", alternativeE: "", correctAlternative: "", imageUrl: "",
};

export default function UfrgsAdminPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const { data: questions = [], isLoading } = useUfrgsQuestions();
  const createMutation = useCreateUfrgsQuestion();
  const deleteMutation = useDeleteUfrgsQuestion();
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.year || !form.number || !form.statement || !form.alternativeA ||
      !form.alternativeB || !form.alternativeC || !form.alternativeD ||
      !form.alternativeE || !form.correctAlternative) {
      toast({ title: "Preencha todos os campos obrigatórios.", variant: "destructive" });
      return;
    }
    try {
      await createMutation.mutateAsync({
        year: parseInt(form.year),
        number: parseInt(form.number),
        context: form.context || undefined,
        statement: form.statement,
        alternativeA: form.alternativeA,
        alternativeB: form.alternativeB,
        alternativeC: form.alternativeC,
        alternativeD: form.alternativeD,
        alternativeE: form.alternativeE,
        correctAlternative: form.correctAlternative.toUpperCase(),
        imageUrl: form.imageUrl || undefined,
      });
      toast({ title: "Questão cadastrada com sucesso!" });
      setForm(EMPTY_FORM);
    } catch (e: any) {
      toast({ title: e.message, variant: "destructive" });
    }
  };

  const Field = ({ label, name, placeholder, textarea }: { label: string; name: string; placeholder?: string; textarea?: boolean }) => (
    <div className="space-y-1">
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      {textarea ? (
        <textarea name={name} value={(form as any)[name]} onChange={handleChange} placeholder={placeholder}
          className="w-full border border-slate-200 rounded-lg p-3 text-sm min-h-[80px] resize-y focus:outline-none focus:ring-2 focus:ring-blue-300" />
      ) : (
        <Input name={name} value={(form as any)[name]} onChange={handleChange} placeholder={placeholder} />
      )}
    </div>
  );

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-10">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Cadastrar Questão UFRGS</h1>
          <p className="text-slate-600 mt-1">Adicione questões de matemática da UFRGS.</p>
        </div>

        {/* Formulário */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-lg p-6 md:p-8 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Ano *" name="year" placeholder="Ex: 2023" />
            <Field label="Número da Questão *" name="number" placeholder="Ex: 42" />
          </div>
          <Field label="Contexto / Texto base (opcional)" name="context" placeholder="Texto introdutório..." textarea />
          <Field label="Enunciado *" name="statement" placeholder="Digite o enunciado completo..." textarea />
          <Field label="URL da imagem (opcional)" name="imageUrl" placeholder="https://..." />

          <div className="space-y-3">
            <p className="text-sm font-semibold text-slate-700">Alternativas *</p>
            {["A", "B", "C", "D", "E"].map(letter => (
              <div key={letter} className="flex items-start gap-3">
                <span className="w-8 h-8 mt-1 flex-shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-600">
                  {letter}
                </span>
                <textarea
                  name={`alternative${letter}`}
                  value={(form as any)[`alternative${letter}`]}
                  onChange={handleChange}
                  placeholder={`Alternativa ${letter}...`}
                  className="flex-1 border border-slate-200 rounded-lg p-3 text-sm min-h-[60px] resize-y focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
            ))}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700">Alternativa Correta *</label>
            <select name="correctAlternative" value={form.correctAlternative} onChange={handleChange}
              className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300">
              <option value="">Selecione...</option>
              {["A", "B", "C", "D", "E"].map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <Button onClick={handleSubmit} disabled={createMutation.isPending}
            className="w-full py-6 rounded-xl font-bold text-lg bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="w-5 h-5 mr-2" />
            {createMutation.isPending ? "Cadastrando..." : "Cadastrar Questão"}
          </Button>
        </div>

        {/* Lista de questões cadastradas */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Questões Cadastradas ({questions.length})
          </h2>

          {isLoading ? (
            <p className="text-slate-400">Carregando...</p>
          ) : questions.length === 0 ? (
            <div className="text-center py-16 border-2 border-dashed rounded-2xl">
              <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-400">Nenhuma questão cadastrada ainda.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {[...questions].sort((a, b) => b.year - a.year || a.number - b.number).map((q, i) => (
                <motion.div key={q.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="bg-white border border-slate-100 rounded-xl p-4 flex items-start justify-between gap-4 shadow-sm">
                  <div>
                    <p className="font-semibold text-slate-800">Questão {q.number} — UFRGS {q.year}</p>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">{q.statement}</p>
                    <span className="inline-block mt-2 text-xs font-medium bg-green-50 text-green-700 border border-green-100 px-2 py-0.5 rounded-full">
                      Gabarito: {q.correctAlternative.toUpperCase()}
                    </span>
                  </div>
                  <button onClick={() => deleteMutation.mutate(q.id)}
                    className="flex-shrink-0 p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}