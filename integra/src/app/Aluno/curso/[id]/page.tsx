"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/header/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  PlayCircle,
  BookOpen,
  Clock,
  Award,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import { getCurso, CursoDTO } from "@/services/cursos";

export default function CursoPage() {
  const params = useParams();
  const router = useRouter();
  const cursoId = parseInt(params.id as string);

  const [curso, setCurso] = useState<CursoDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [aulaAtual, setAulaAtual] = useState(0);

  const links = [
    { href: "/Aluno", label: "Dashboard" },
    { href: "/Tecnologia/Curso", label: "Todos os Cursos" },
  ];

  const carregarCurso = React.useCallback(async () => {
    setLoading(true);
    const data = await getCurso(cursoId);
    setCurso(data);
    setLoading(false);
  }, [cursoId]);

  useEffect(() => {
    carregarCurso();
  }, [carregarCurso]);

  // Simulação de aulas (depois será pego da API)
  const aulas = [
    {
      id: 1,
      titulo: "Introdução ao Curso",
      duracao: "15 min",
      concluida: false,
    },
    { id: 2, titulo: "Conceitos Básicos", duracao: "25 min", concluida: false },
    { id: 3, titulo: "Prática Guiada", duracao: "30 min", concluida: false },
    { id: 4, titulo: "Projeto Prático", duracao: "45 min", concluida: false },
    { id: 5, titulo: "Avaliação Final", duracao: "20 min", concluida: false },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header links={links} showAvatar={true} />
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-600">Carregando curso...</p>
        </div>
      </div>
    );
  }

  if (!curso) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header links={links} showAvatar={true} />
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-600">Curso não encontrado</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={true} />

      <div className="container mx-auto px-4 py-8">
        {/* Cabeçalho do Curso */}
        <div className="mb-6">
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <div className="bg-gradient-to-r from-[#00008b] to-blue-600 text-white rounded-lg p-8">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <Badge className="bg-green-500 text-white mb-3">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Inscrito
                </Badge>
                <h1 className="text-4xl font-bold mb-4">{curso.titulo}</h1>
                <p className="text-blue-100 mb-6">{curso.descricao}</p>

                <div className="flex gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    <span>{curso.totalAulas || aulas.length} aulas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span>{curso.cargaHoraria}h total</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    <span>{curso.pontuacaoMaxima} pts</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <Badge
                  variant="outline"
                  className="text-white border-white mb-2"
                >
                  {curso.nivel}
                </Badge>
                <br />
                <Badge variant="outline" className="text-white border-white">
                  {curso.especializacao}
                </Badge>
              </div>
            </div>

            {/* Barra de Progresso */}
            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span>Progresso do Curso</span>
                <span>0%</span>
              </div>
              <Progress value={0} className="h-3" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Playlist de Aulas */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PlayCircle className="w-6 h-6 text-[#00008b]" />
                  Playlist do Curso
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {aulas.map((aula, index) => (
                    <div
                      key={aula.id}
                      onClick={() => setAulaAtual(index)}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        aulaAtual === index
                          ? "border-[#00008b] bg-blue-50"
                          : "hover:border-gray-400 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              aula.concluida
                                ? "bg-green-500 text-white"
                                : aulaAtual === index
                                ? "bg-[#00008b] text-white"
                                : "bg-gray-200 text-gray-600"
                            }`}
                          >
                            {aula.concluida ? (
                              <CheckCircle className="w-5 h-5" />
                            ) : (
                              <span className="font-semibold">{index + 1}</span>
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {aula.titulo}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {aula.duracao}
                            </p>
                          </div>
                        </div>
                        <PlayCircle
                          className={`w-6 h-6 ${
                            aulaAtual === index
                              ? "text-[#00008b]"
                              : "text-gray-400"
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Informações Adicionais */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sobre o Curso</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Especialização</h4>
                  <Badge>{curso.especializacao}</Badge>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Nível</h4>
                  <Badge variant="outline">{curso.nivel}</Badge>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Carga Horária</h4>
                  <p className="text-gray-600">{curso.cargaHoraria} horas</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Pontuação Máxima</h4>
                  <p className="text-gray-600">
                    {curso.pontuacaoMaxima} pontos
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Certificado</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Complete todas as aulas e avaliações para receber seu
                  certificado
                </p>
                <Button disabled className="w-full">
                  <Award className="w-4 h-4 mr-2" />
                  Certificado Bloqueado
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
