"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Users,
  Clock,
  Search,
  Filter,
  PlayCircle,
} from "lucide-react";
import {
  getCursos,
  inscreverCurso,
  verificarInscricao,
  CursoDTO,
} from "@/services/cursos";
import { useRouter } from "next/navigation";

interface CursosListComponentProps {
  alunoId: number;
  especializacao?: string;
}

const CursosListComponent: React.FC<CursosListComponentProps> = ({
  alunoId,
  especializacao: especializacaoInicial,
}) => {
  const router = useRouter();
  const [cursos, setCursos] = useState<CursoDTO[]>([]);
  const [cursosFiltrados, setCursosFiltrados] = useState<CursoDTO[]>([]);
  const [inscricoesMap, setInscricoesMap] = useState<Record<number, boolean>>(
    {}
  );
  const [loading, setLoading] = useState(true);

  // Filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [filtroEspecializacao, setFiltroEspecializacao] = useState(
    especializacaoInicial || "all"
  );
  const [filtroNivel, setFiltroNivel] = useState("all");

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState({
    title: "",
    description: "",
    variant: "default" as "default" | "destructive",
  });

  const toast = ({
    title,
    description,
    variant,
  }: {
    title: string;
    description: string;
    variant?: "default" | "destructive";
  }) => {
    setToastMessage({ title, description, variant: variant || "default" });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };
  const loadCursos = async () => {
    setLoading(true);
    try {
      const data = await getCursos();
      setCursos(data);

      // Verificar inscrições para todos os cursos
      const inscricoesChecks = await Promise.all(
        data.map(async (curso) => {
          const jaInscrito = await verificarInscricao(curso.id, alunoId);
          return { cursoId: curso.id, jaInscrito };
        })
      );

      const inscricoesRecord: Record<number, boolean> = {};
      inscricoesChecks.forEach(({ cursoId, jaInscrito }) => {
        inscricoesRecord[cursoId] = jaInscrito;
      });
      setInscricoesMap(inscricoesRecord);
    } catch (error) {
      console.error("Erro ao carregar cursos:", error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar os cursos",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadCursos();
  }, [loadCursos]);

  useEffect(() => {
    aplicarFiltros();
  }, [cursos, searchTerm, filtroEspecializacao, filtroNivel]);

  const aplicarFiltros = () => {
    let resultado = [...cursos];

    // Filtro por texto de busca
    if (searchTerm) {
      resultado = resultado.filter(
        (curso) =>
          curso.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          curso.descricao.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por especialização
    if (filtroEspecializacao !== "all") {
      resultado = resultado.filter(
        (curso) => curso.especializacao === filtroEspecializacao
      );
    }

    // Filtro por nível
    if (filtroNivel !== "all") {
      resultado = resultado.filter((curso) => curso.nivel === filtroNivel);
    }

    setCursosFiltrados(resultado);
  };

  const handleInscrever = async (curso: CursoDTO) => {
    try {
      const resultado = await inscreverCurso(curso.id, alunoId);

      if (resultado.success) {
        toast({
          title: "Sucesso!",
          description: resultado.mensagem,
        });

        // Atualizar mapa de inscrições
        setInscricoesMap((prev) => ({
          ...prev,
          [curso.id]: true,
        }));

        // Recarregar inscrições para garantir atualização
        await loadCursos();

        // Redirecionar para a página do curso após 1 segundo
        setTimeout(() => {
          router.push(`/Aluno/curso/${curso.id}`);
        }, 1000);
      } else if (resultado.jaInscrito) {
        toast({
          title: "Atenção",
          description: "Redirecionando para o curso...",
        });
        setTimeout(() => {
          router.push(`/Aluno/curso/${curso.id}`);
        }, 500);
      } else {
        toast({
          title: "Erro",
          description: resultado.mensagem,
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Erro",
        description: "Não foi possível processar a inscrição",
        variant: "destructive",
      });
    }
  };

  const handleAcessarCurso = (cursoId: number) => {
    router.push(`/Aluno/curso/${cursoId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-600">Carregando cursos...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho com busca e filtros */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Buscar cursos por título ou descrição..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex gap-4 flex-wrap">
          <Select
            value={filtroEspecializacao}
            onValueChange={setFiltroEspecializacao}
          >
            <SelectTrigger className="w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Especialização" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas Especializações</SelectItem>
              <SelectItem value="Frontend">Frontend</SelectItem>
              <SelectItem value="Backend">Backend</SelectItem>
              <SelectItem value="Database">Database</SelectItem>
              <SelectItem value="FullStack">FullStack</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filtroNivel} onValueChange={setFiltroNivel}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Nível" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos Níveis</SelectItem>
              <SelectItem value="Iniciante">Iniciante</SelectItem>
              <SelectItem value="Intermediário">Intermediário</SelectItem>
              <SelectItem value="Avançado">Avançado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="text-sm text-gray-600">
        {cursosFiltrados.length}{" "}
        {cursosFiltrados.length === 1
          ? "curso encontrado"
          : "cursos encontrados"}
      </div>

      {/* Lista de cursos */}
      {cursosFiltrados.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500">
              Nenhum curso encontrado com os filtros selecionados
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cursosFiltrados.map((curso) => {
            const jaInscrito = inscricoesMap[curso.id] || false;

            return (
              <Card
                key={curso.id}
                className="hover:shadow-lg transition-shadow flex flex-col"
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline">{curso.especializacao}</Badge>
                    <Badge variant="secondary">{curso.nivel}</Badge>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">
                    {curso.titulo}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-1">
                    {curso.descricao}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4 text-[#00008b]" />
                        <span>{curso.alunosInscritos || 0} alunos</span>
                      </span>
                      <span className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4 text-[#00008b]" />
                        <span>{curso.cargaHoraria}h</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#00008b]" />
                        <span>{curso.totalAulas} aulas</span>
                      </span>
                      <span className="font-semibold text-[#00008b]">
                        {curso.pontuacaoMaxima} pts
                      </span>
                    </div>
                  </div>

                  {jaInscrito ? (
                    <Button
                      onClick={() => handleAcessarCurso(curso.id)}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      <PlayCircle className="w-4 h-4 mr-2" />
                      Acessar Curso
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleInscrever(curso)}
                      className="w-full bg-[#00008b] hover:bg-blue-700"
                    >
                      Inscrever-se
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Toast */}
      {showToast && (
        <div
          className={`fixed bottom-4 right-4 p-4 rounded shadow-lg z-50 ${
            toastMessage.variant === "destructive"
              ? "bg-red-600 text-white"
              : "bg-green-600 text-white"
          }`}
        >
          <h4 className="font-bold">{toastMessage.title}</h4>
          <p>{toastMessage.description}</p>
        </div>
      )}
    </div>
  );
};

export default CursosListComponent;
