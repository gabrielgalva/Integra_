"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trophy, Medal, Award, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RankingTableProps {
  onBackClick: () => void;
}

const estudantesData = [
  {
    ranking: "1",
    aluno: "Juliana Camilo",
    especializacao: "Backend",
    projetos: 8,
    pontuacao: 950,
  },
  {
    ranking: "2",
    aluno: "Gabriel Santos",
    especializacao: "Frontend",
    projetos: 7,
    pontuacao: 920,
  },
  {
    ranking: "3",
    aluno: "Aline Souza",
    especializacao: "Database",
    projetos: 6,
    pontuacao: 890,
  },
  {
    ranking: "4",
    aluno: "João Silva",
    especializacao: "Frontend",
    projetos: 6,
    pontuacao: 870,
  },
  {
    ranking: "5",
    aluno: "Carlos Pereira",
    especializacao: "Backend",
    projetos: 5,
    pontuacao: 850,
  },
  {
    ranking: "6",
    aluno: "Marina Costa",
    especializacao: "Database",
    projetos: 5,
    pontuacao: 830,
  },
  {
    ranking: "7",
    aluno: "Marcos Lima",
    especializacao: "Frontend",
    projetos: 4,
    pontuacao: 810,
  },
  {
    ranking: "8",
    aluno: "Ana Paula",
    especializacao: "Backend",
    projetos: 4,
    pontuacao: 790,
  },
  {
    ranking: "9",
    aluno: "Rafael Oliveira",
    especializacao: "Database",
    projetos: 3,
    pontuacao: 770,
  },
  {
    ranking: "10",
    aluno: "Fernanda Rocha",
    especializacao: "Frontend",
    projetos: 3,
    pontuacao: 750,
  },
];

const especializacaoColors: Record<string, string> = {
  Frontend: "bg-blue-100 text-blue-800",
  Backend: "bg-green-100 text-green-800",
  Database: "bg-purple-100 text-purple-800",
};

const RankingTable: React.FC<RankingTableProps> = ({ onBackClick }) => {
  const [filtroEspecializacao, setFiltroEspecializacao] =
    useState<string>("Todas");

  const estudantesFiltrados =
    filtroEspecializacao === "Todas"
      ? estudantesData
      : estudantesData.filter(
          (estudante) => estudante.especializacao === filtroEspecializacao
        );

  const getRankingIcon = (posicao: string) => {
    switch (posicao) {
      case "1":
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case "2":
        return <Medal className="w-6 h-6 text-gray-400" />;
      case "3":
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

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-[#00008b] text-white p-4">
          <h2 className="text-2xl font-bold text-center">
            Ranking de Tecnologia - {filtroEspecializacao}
          </h2>
        </div>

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
                  Projetos
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  Pontuação
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {estudantesFiltrados.map((estudante, index) => (
                <tr
                  key={index}
                  className={`hover:bg-gray-50 transition-colors ${
                    index < 3
                      ? "bg-gradient-to-r from-yellow-50 to-transparent"
                      : ""
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getRankingIcon(estudante.ranking)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {estudante.aluno}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        especializacaoColors[estudante.especializacao]
                      }`}
                    >
                      {estudante.especializacao}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {estudante.projetos}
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
      </div>
    </div>
  );
};

export default RankingTable;
