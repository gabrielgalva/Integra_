"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Award, TrendingUp, Medal, Trophy, Crown } from "lucide-react";
import { getRanking, RankingDTO } from "@/services/dashboard";

interface RankingComponentProps {
  alunoId?: number;
  especializacao?: string;
}

const RankingComponent: React.FC<RankingComponentProps> = ({
  alunoId,
  especializacao: especializacaoInicial,
}) => {
  const [rankingData, setRankingData] = useState<RankingDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedEspecializacao, setSelectedEspecializacao] = useState<string>(
    especializacaoInicial || "all"
  );

  const loadRanking = React.useCallback(async () => {
    setLoading(true);
    try {
      const espec =
        selectedEspecializacao === "all" ? undefined : selectedEspecializacao;
      const data = await getRanking(alunoId, espec);
      setRankingData(data);
    } catch (error) {
      console.error("Erro ao carregar ranking:", error);
    } finally {
      setLoading(false);
    }
  }, [alunoId, selectedEspecializacao]);

  useEffect(() => {
    loadRanking();
  }, [loadRanking]);

  const getPosicaoIcon = (posicao: number) => {
    switch (posicao) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Trophy className="w-6 h-6 text-orange-600" />;
      default:
        return null;
    }
  };

  const getPosicaoColor = (posicao: number) => {
    switch (posicao) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600";
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-500";
      case 3:
        return "bg-gradient-to-r from-orange-400 to-orange-600";
      default:
        return "bg-[#00008b]";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-600">Carregando ranking...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Award className="w-8 h-8 text-[#00008b]" />
            Ranking de Alunos
          </h2>
          <p className="text-gray-600">
            Acompanhe os melhores alunos da plataforma
          </p>
        </div>
        <Select
          value={selectedEspecializacao}
          onValueChange={setSelectedEspecializacao}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Especialização" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Áreas</SelectItem>
            <SelectItem value="Frontend">Frontend</SelectItem>
            <SelectItem value="Backend">Backend</SelectItem>
            <SelectItem value="Database">Database</SelectItem>
            <SelectItem value="FullStack">FullStack</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Minha Posição (se alunoId for fornecido) */}
      {rankingData?.minhaPosicao && (
        <Card className="border-2 border-[#00008b] bg-blue-50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#00008b]" />
              Sua Posição no Ranking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 bg-white rounded-lg">
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${getPosicaoColor(
                    rankingData.minhaPosicao.posicao
                  )}`}
                >
                  {rankingData.minhaPosicao.posicao <= 3
                    ? getPosicaoIcon(rankingData.minhaPosicao.posicao)
                    : `#${rankingData.minhaPosicao.posicao}`}
                </div>
                <div>
                  <p className="font-bold text-lg">
                    {rankingData.minhaPosicao.nome}
                  </p>
                  <p className="text-sm text-gray-600">
                    {rankingData.minhaPosicao.especializacao || "N/A"}
                  </p>
                </div>
              </div>
              <Badge className="bg-[#00008b] text-white text-lg px-4 py-2">
                {rankingData.minhaPosicao.pontuacao} pts
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Top 10 do Ranking */}
      <Card>
        <CardHeader>
          <CardTitle>Top {rankingData?.ranking.length || 0} Alunos</CardTitle>
        </CardHeader>
        <CardContent>
          {!rankingData || rankingData.ranking.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Award className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p>Nenhum aluno no ranking ainda</p>
            </div>
          ) : (
            <div className="space-y-3">
              {rankingData.ranking.map((aluno) => (
                <div
                  key={aluno.id}
                  className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                    aluno.id === alunoId
                      ? "bg-blue-100 border-2 border-[#00008b]"
                      : "bg-gray-50 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${getPosicaoColor(
                        aluno.posicao
                      )}`}
                    >
                      {aluno.posicao <= 3 ? (
                        getPosicaoIcon(aluno.posicao)
                      ) : (
                        <span className="text-sm">{aluno.posicao}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">
                        {aluno.nome}
                      </p>
                      <p className="text-sm text-gray-600">
                        {aluno.especializacao || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {aluno.posicao <= 3 && (
                      <Badge
                        variant="outline"
                        className={
                          aluno.posicao === 1
                            ? "border-yellow-500 text-yellow-700"
                            : aluno.posicao === 2
                            ? "border-gray-500 text-gray-700"
                            : "border-orange-500 text-orange-700"
                        }
                      >
                        Top {aluno.posicao}
                      </Badge>
                    )}
                    <Badge className="bg-[#00008b] text-white">
                      {aluno.pontuacao} pts
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Informações sobre o Ranking */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#00008b]" />
            Como Funciona o Ranking?
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00008b] rounded-full"></div>
              <span>Complete cursos para ganhar pontos</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00008b] rounded-full"></div>
              <span>Participe de projetos e ganhe pontuação extra</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00008b] rounded-full"></div>
              <span>Candidaturas aprovadas aumentam sua pontuação</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00008b] rounded-full"></div>
              <span>O ranking é atualizado em tempo real</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default RankingComponent;
