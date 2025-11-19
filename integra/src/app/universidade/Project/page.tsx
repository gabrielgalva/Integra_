import ProjectCreateShared from "@/components/shared/project-create";
import { useEffect, useState } from "react";
import { getProjetos, ProjetoDTO } from "@/services/projetos";
import { Calendar, Users, Layers } from "lucide-react";

// SHADCN
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function UniversidadeProjectPage() {
  const [projetos, setProjetos] = useState<ProjetoDTO[]>([]);
  const [universidadeId, setUniversidadeId] = useState<number | null>(null);

  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (id) setUniversidadeId(Number(id));
  }, []);

  useEffect(() => {
    async function fetchProjetos() {
      if (universidadeId) {
        const all = await getProjetos(undefined, undefined, universidadeId);
        setProjetos(all);
      }
    }
    fetchProjetos();
  }, [universidadeId]);

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto pb-10">
        {/* Header + Botão */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-[#00008b]">
            Projetos Criados pela Universidade
          </h1>

          {/* BOTÃO ABRE DIALOG */}
          <Dialog>
            <DialogTrigger asChild>
              <button className="px-4 py-2 rounded-lg bg-[#00008b] text-white font-semibold shadow hover:bg-blue-900 transition">
                Criar Projeto
              </button>
            </DialogTrigger>

            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle className="text-[#00008b]">
                  Criar Novo Projeto
                </DialogTitle>
              </DialogHeader>

              <ProjectCreateShared tipoUsuario="universidade" />
            </DialogContent>
          </Dialog>
        </div>

        {/* LISTAGEM */}
        {projetos.length === 0 ? (
          <div className="text-gray-500 text-center mt-10">
            Nenhum projeto criado ainda.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {projetos.map((projeto) => (
              <div
                key={projeto.id}
                className="p-6 bg-white rounded-2xl shadow-lg border-l-8 border-[#00008b] flex flex-col gap-2 hover:scale-[1.02] transition-transform"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Layers className="w-5 h-5 text-[#00008b]" />
                  <span className="font-bold text-lg text-[#00008b]">
                    {projeto.titulo}
                  </span>
                </div>

                <div className="text-gray-600 text-sm mb-1 flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <Layers className="w-4 h-4" /> {projeto.especializacao}
                  </span>

                  <span className="ml-2 px-2 py-0.5 rounded bg-blue-50 text-blue-800 text-xs font-semibold">
                    {projeto.dificuldade}
                  </span>
                </div>

                <div className="text-gray-700 text-sm mb-2 line-clamp-3">
                  {projeto.descricao}
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-gray-500 mb-2">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    Vagas: {projeto.vagasOcupadas}/{projeto.vagasDisponiveis}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Início: {projeto.dataInicio?.slice(0, 10)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Fim: {projeto.dataFim?.slice(0, 10)}
                  </span>
                </div>

                <div className="flex justify-end">
                  <button className="px-3 py-1 rounded bg-[#00008b] text-white text-xs font-semibold hover:bg-blue-900 transition">
                    Ver Detalhes
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
