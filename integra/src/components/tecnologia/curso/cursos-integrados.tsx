"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { getCursos, inscreverCurso, CursoDTO } from "@/services/cursos";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Award, Users } from "lucide-react";

export default function CursosIntegrados() {
  const [cursos, setCursos] = useState<CursoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [especializacao, setEspecializacao] = useState<string>("");
  const [inscrevendo, setInscrevendo] = useState<number | null>(null);

  const carregarCursos = useCallback(async () => {
    setLoading(true);
    const dados = await getCursos(especializacao || undefined);
    setCursos(dados);
    setLoading(false);
  }, [especializacao]);

  useEffect(() => {
    carregarCursos();
  }, [carregarCursos, especializacao]);

  async function handleInscrever(cursoId: number) {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Você precisa estar logado para se inscrever");
      return;
    }

    setInscrevendo(cursoId);
    const resultado = await inscreverCurso(cursoId, parseInt(userId));

    if (resultado.mensagem) {
      alert(resultado.mensagem);
    }
    setInscrevendo(null);
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#00008b] mb-4">
          Cursos Disponíveis
        </h1>

        {/* Filtros */}
        <div className="flex gap-4 mb-6">
          <Button
            variant={especializacao === "" ? "default" : "outline"}
            onClick={() => setEspecializacao("")}
          >
            Todos
          </Button>
          <Button
            variant={especializacao === "Frontend" ? "default" : "outline"}
            onClick={() => setEspecializacao("Frontend")}
          >
            Frontend
          </Button>
          <Button
            variant={especializacao === "Backend" ? "default" : "outline"}
            onClick={() => setEspecializacao("Backend")}
          >
            Backend
          </Button>
          <Button
            variant={especializacao === "Database" ? "default" : "outline"}
            onClick={() => setEspecializacao("Database")}
          >
            Database
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Carregando cursos...</p>
        </div>
      ) : cursos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Nenhum curso encontrado</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cursos.map((curso) => (
            <Card key={curso.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                {curso.imagemUrl && (
                  <Image
                    src={curso.imagemUrl}
                    alt={curso.titulo}
                    width={400}
                    height={192}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{curso.especializacao}</Badge>
                  <Badge variant="outline">{curso.nivel}</Badge>
                </div>
                <CardTitle className="text-xl">{curso.titulo}</CardTitle>
                <CardDescription>{curso.descricao}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <BookOpen className="w-4 h-4" />
                    <span>{curso.totalAulas} aulas</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{curso.cargaHoraria}h de conteúdo</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>{curso.pontuacaoMaxima} pontos</span>
                  </div>
                  {curso.alunosInscritos !== undefined && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{curso.alunosInscritos} alunos inscritos</span>
                    </div>
                  )}
                </div>
                <Button
                  className="w-full bg-[#00008b] hover:bg-blue-800"
                  onClick={() => handleInscrever(curso.id)}
                  disabled={inscrevendo === curso.id}
                >
                  {inscrevendo === curso.id ? "Inscrevendo..." : "Inscrever-se"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
