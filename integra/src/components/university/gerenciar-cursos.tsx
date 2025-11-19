"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BookOpen, Plus, Users, Clock } from "lucide-react";
import {
  CursoDTO,
  CreateCursoDTO,
  getCursos,
  createCurso,
} from "@/services/cursos";

interface GerenciarCursosProps {
  universidadeId: number;
}

const GerenciarCursos: React.FC<GerenciarCursosProps> = ({
  universidadeId,
}) => {
  const [cursos, setCursos] = useState<CursoDTO[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [novoCurso, setNovoCurso] = useState<CreateCursoDTO>({
    titulo: "",
    descricao: "",
    especializacao: "Frontend",
    nivel: "Iniciante",
    cargaHoraria: 40,
    pontuacaoMaxima: 100,
    imagemUrl: "",
    universidadeId: universidadeId,
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState({
    title: "",
    description: "",
    variant: "default" as "default" | "destructive",
  });

  useEffect(() => {
    loadCursos();
  }, []);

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
    } catch (error) {
      console.error("Erro ao carregar cursos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCurso = async () => {
    if (!novoCurso.titulo || !novoCurso.descricao) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive",
      });
      return;
    }

    try {
      await createCurso(novoCurso);
      toast({
        title: "Sucesso!",
        description: "Curso criado com sucesso. Os alunos foram notificados!",
      });
      setIsDialogOpen(false);
      setNovoCurso({
        titulo: "",
        descricao: "",
        especializacao: "Frontend",
        nivel: "Iniciante",
        cargaHoraria: 40,
        pontuacaoMaxima: 100,
        imagemUrl: "",
        universidadeId: universidadeId,
      });
      loadCursos();
    } catch{
      toast({
        title: "Erro",
        description: "Não foi possível criar o curso",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Gerenciar Cursos</h2>
          <p className="text-gray-600">Crie e gerencie cursos para os alunos</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#00008b] hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Criar Curso
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Criar Novo Curso</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="titulo">Título do Curso *</Label>
                <Input
                  id="titulo"
                  value={novoCurso.titulo}
                  onChange={(e) =>
                    setNovoCurso({ ...novoCurso, titulo: e.target.value })
                  }
                  placeholder="Ex: React Avançado"
                />
              </div>

              <div>
                <Label htmlFor="descricao">Descrição *</Label>
                <Textarea
                  id="descricao"
                  value={novoCurso.descricao}
                  onChange={(e) =>
                    setNovoCurso({ ...novoCurso, descricao: e.target.value })
                  }
                  placeholder="Descreva o conteúdo do curso..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="especializacao">Especialização *</Label>
                  <Select
                    value={novoCurso.especializacao}
                    onValueChange={(value) =>
                      setNovoCurso({ ...novoCurso, especializacao: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Frontend">Frontend</SelectItem>
                      <SelectItem value="Backend">Backend</SelectItem>
                      <SelectItem value="Database">Database</SelectItem>
                      <SelectItem value="FullStack">FullStack</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="nivel">Nível *</Label>
                  <Select
                    value={novoCurso.nivel}
                    onValueChange={(value) =>
                      setNovoCurso({ ...novoCurso, nivel: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Iniciante">Iniciante</SelectItem>
                      <SelectItem value="Intermediário">
                        Intermediário
                      </SelectItem>
                      <SelectItem value="Avançado">Avançado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cargaHoraria">Carga Horária (horas)</Label>
                  <Input
                    id="cargaHoraria"
                    type="number"
                    value={novoCurso.cargaHoraria}
                    onChange={(e) =>
                      setNovoCurso({
                        ...novoCurso,
                        cargaHoraria: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="pontuacao">Pontuação Máxima</Label>
                  <Input
                    id="pontuacao"
                    type="number"
                    value={novoCurso.pontuacaoMaxima}
                    onChange={(e) =>
                      setNovoCurso({
                        ...novoCurso,
                        pontuacaoMaxima: parseInt(e.target.value) || 100,
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="imagemUrl">URL da Imagem (opcional)</Label>
                <Input
                  id="imagemUrl"
                  value={novoCurso.imagemUrl}
                  onChange={(e) =>
                    setNovoCurso({ ...novoCurso, imagemUrl: e.target.value })
                  }
                  placeholder="https://..."
                />
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleCreateCurso}
                  className="bg-[#00008b] hover:bg-blue-700"
                >
                  Criar Curso
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Carregando cursos...</p>
        </div>
      ) : cursos.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500">Nenhum curso cadastrado ainda</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cursos.map((curso) => (
            <Card key={curso.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{curso.titulo}</CardTitle>
                  <Badge variant="outline">{curso.especializacao}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {curso.descricao}
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{curso.cargaHoraria}h</span>
                    <Badge variant="secondary" className="ml-2">
                      {curso.nivel}
                    </Badge>
                  </div>
                  {curso.alunosInscritos !== undefined && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{curso.alunosInscritos} alunos inscritos</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-gray-600">
                    <BookOpen className="w-4 h-4" />
                    <span>{curso.totalAulas} aulas</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      {showToast && (
        <div
          className={`fixed bottom-4 right-4 p-4 rounded shadow-lg ${
            toastMessage.variant === "destructive"
              ? "bg-red-500 text-white"
              : "bg-green-500 text-white"
          }`}
        >
          <h4 className="font-bold">{toastMessage.title}</h4>
          <p>{toastMessage.description}</p>
        </div>
      )}
    </div>
  );
};

export default GerenciarCursos;
