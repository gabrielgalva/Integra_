"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trophy, Medal, Award, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getRanking, AlunoTopRankingDTO } from "@/services/dashboard";

interface RankingTableProps {
  onBackClick: () => void;
}

const especializacaoColors: Record<string, string> = {
  Frontend: "bg-blue-100 text-blue-800",
  Backend: "bg-green-100 text-green-800",
  Database: "bg-purple-100 text-purple-800",
};

const RankingTable: React.FC<RankingTableProps> = ({ onBackClick }) => {
  const [filtroEspecializacao, setFiltroEspecializacao] =
    useState<string>("Todas");
  const [estudantes, setEstudantes] = useState<AlunoTopRankingDTO[]>([]);
  const [minhaPosicao, setMinhaPosicao] = useState<AlunoTopRankingDTO | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const carregarRanking = React.useCallback(async () => {
    setLoading(true);
    const userId = localStorage.getItem("userId");
    const dados = await getRanking(
      userId ? parseInt(userId) : undefined,
      filtroEspecializacao !== "Todas" ? filtroEspecializacao : undefined
    );

    if (dados) {
      setEstudantes(dados.ranking);
      setMinhaPosicao(dados.minhaPosicao || null);
    }
    setLoading(false);
  }, [filtroEspecializacao]);

  useEffect(() => {
    carregarRanking();
  }, [carregarRanking]);

  const getRankingIcon = (posicao: number) => {
    switch (posicao) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return (
          <span className="w-6 h-6 flex items-center justify-center text-gray-600 font-bold">
            {posicao}
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <Button
          onClick={onBackClick}
          variant="outline"
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Button>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-600">
              Filtrar por:
            </span>
          </div>
          <Select
            value={filtroEspecializacao}
            onValueChange={setFiltroEspecializacao}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Especialização" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Todas">Todas</SelectItem>
              <SelectItem value="Frontend">Frontend</SelectItem>
              <SelectItem value="Backend">Backend</SelectItem>
              <SelectItem value="Database">Database</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Minha Posição */}
      {minhaPosicao && (
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4 mb-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Sua Posição no Ranking</p>
              <p className="text-3xl font-bold">#{minhaPosicao.posicao}</p>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90">Sua Pontuação</p>
              <p className="text-3xl font-bold">{minhaPosicao.pontuacao}</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-[#00008b] text-white p-4">
          <h2 className="text-2xl font-bold text-center">
            Ranking de Tecnologia - {filtroEspecializacao}
          </h2>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Carregando ranking...</p>
          </div>
        ) : estudantes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Nenhum aluno encontrado no ranking.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Posição
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Estudante
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Especialização
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Pontuação
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {estudantes.map((estudante) => (
                  <tr
                    key={estudante.id}
                    className={`hover:bg-gray-50 transition-colors ${
                      estudante.posicao <= 3
                        ? "bg-gradient-to-r from-yellow-50 to-transparent"
                        : ""
                    } ${minhaPosicao?.id === estudante.id ? "bg-blue-50" : ""}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getRankingIcon(estudante.posicao)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {estudante.nome}
                        {minhaPosicao?.id === estudante.id && (
                          <span className="ml-2 text-xs bg-blue-500 text-white px-2 py-1 rounded">
                            Você
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {estudante.especializacao && (
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                            especializacaoColors[estudante.especializacao] ||
                            "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {estudante.especializacao}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-[#00008b]">
                        {estudante.pontuacao}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default RankingTable;
