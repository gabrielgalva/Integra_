"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Clock, TrendingUp } from "lucide-react";
import { useCursosPopulares } from "@/hooks/use-cursos-populares";
import Link from "next/link";

interface CursosPopularesComponentProps {
  limit?: number;
  showHeader?: boolean;
}

const CursosPopularesComponent: React.FC<CursosPopularesComponentProps> = ({
  limit = 5,
  showHeader = true,
}) => {
  const { cursos, loading, error } = useCursosPopulares({
    limit,
    autoRefresh: true,
    refreshInterval: 60000, // Atualiza a cada 1 minuto
  });

  if (loading) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">Carregando cursos populares...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {showHeader && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-[#00008b]" />
            Cursos Mais Populares
          </h2>
          <p className="text-gray-600">Cursos com maior número de inscrições</p>
        </div>
      )}

      {cursos.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500">Nenhum curso cadastrado ainda</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cursos.map((curso, index) => (
            <Link key={curso.id} href={`/University/curso/${curso.id}`}>
              <Card className="hover:shadow-lg transition-all cursor-pointer h-full">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge
                          className={`${
                            index === 0
                              ? "bg-yellow-500"
                              : index === 1
                              ? "bg-gray-400"
                              : index === 2
                              ? "bg-orange-600"
                              : "bg-[#00008b]"
                          }`}
                        >
                          #{index + 1}
                        </Badge>
                        <Badge variant="outline">{curso.especializacao}</Badge>
                      </div>
                      <CardTitle className="text-lg">{curso.titulo}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {curso.descricao}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4 text-[#00008b]" />
                        <span className="font-semibold">
                          {curso.alunosInscritos || 0}
                        </span>
                        <span>alunos</span>
                      </span>
                      <Badge variant="secondary">{curso.nivel}</Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {curso.cargaHoraria}h
                      </span>
                      <span className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        {curso.totalAulas} aulas
                      </span>
                    </div>
                  </div>

                  {/* Barra de popularidade */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Popularidade</span>
                      <span>
                        {Math.min(100, (curso.alunosInscritos || 0) * 5)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#00008b] h-2 rounded-full transition-all"
                        style={{
                          width: `${Math.min(
                            100,
                            (curso.alunosInscritos || 0) * 5
                          )}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {/* Informação de atualização */}
      <div className="text-xs text-gray-500 text-center">
        Atualizado automaticamente • Ordenado por número de inscrições
      </div>
    </div>
  );
};

export default CursosPopularesComponent;
