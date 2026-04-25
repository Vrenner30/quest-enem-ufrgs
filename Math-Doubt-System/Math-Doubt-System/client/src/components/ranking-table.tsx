import { type Ticket } from "@shared/routes";
import { Trophy, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

interface RankingTableProps {
  tickets: Ticket[];
  onSelectTicket: (year: number, index: number) => void;
}

export function RankingTable({ tickets, onSelectTicket }: RankingTableProps) {
  const sortedTickets = [...tickets].sort((a, b) => b.votes - a.votes);

  if (tickets.length === 0) {
    return (
      <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-300">
        <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Trophy className="w-8 h-8 text-slate-300" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">Nenhuma dúvida registrada</h3>
        <p className="text-slate-500 mt-2 max-w-sm mx-auto">
          Assim que os alunos começarem a registrar dúvidas, o ranking aparecerá aqui.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Ranking de Dúvidas
          </h3>
          <p className="text-sm text-slate-500 mt-1">Clique em uma questão para visualizá-la</p>
        </div>
        <div className="text-sm font-medium text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
          Total: {tickets.length} questões
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/30 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th className="px-6 py-4 w-20 text-center">Pos.</th>
              <th className="px-6 py-4">Questão</th>
              <th className="px-6 py-4 w-32">Ano</th>
              <th className="px-6 py-4 w-32 text-right">Votos</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedTickets.map((ticket, index) => (
              <motion.tr
                key={ticket.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelectTicket(ticket.examYear, ticket.questionId)}
                className="hover:bg-blue-50/60 transition-colors group cursor-pointer"
              >
                <td className="px-6 py-4 text-center">
                  <div className={`
                    inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm
                    ${index === 0 ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' : ''}
                    ${index === 1 ? 'bg-slate-200 text-slate-700 border border-slate-300' : ''}
                    ${index === 2 ? 'bg-orange-100 text-orange-800 border border-orange-200' : ''}
                    ${index > 2 ? 'text-slate-400 font-medium' : ''}
                  `}>
                    {index + 1}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-800 group-hover:text-primary transition-colors">
                    {ticket.title || `Questão ${ticket.questionId}`}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">ID: {ticket.questionId}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-600">
                    {ticket.examYear}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 font-bold text-slate-900">
                    {ticket.votes}
                    <Users className="w-4 h-4 text-slate-400" />
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}