"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Briefcase,
  MapPin,
  Calendar,
  DollarSign,
  CheckCircle,
  Search,
  Filter,
} from "lucide-react";
import {
  getVagas,
  candidatarVaga,
  verificarCandidatura,
  VagaDTO,
} from "@/services/vagas";

interface VagasListComponentProps {
  alunoId: number;
  especializacao?: string;
}

const VagasListComponent: React.FC<VagasListComponentProps> = ({
  alunoId,
  especializacao: especializacaoInicial,
}) => {
  const [vagas, setVagas] = useState<VagaDTO[]>([]);
  const [vagasFiltradas, setVagasFiltradas] = useState<VagaDTO[]>([]);
  const [candidaturasMap, setCandidaturasMap] = useState<
    Record<number, boolean>
  >({});
  const [loading, setLoading] = useState(true);
  const [selectedVaga, setSelectedVaga] = useState<VagaDTO | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [cartaApresentacao, setCartaApresentacao] = useState("");
  const [curriculoUrl, setCurriculoUrl] = useState("");

  // Filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [filtroEspecializacao, setFiltroEspecializacao] = useState(
    especializacaoInicial || "all"
  );
  const [filtroModalidade, setFiltroModalidade] = useState("all");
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

  useEffect(() => {
    loadVagas();
  }, [alunoId]);

  useEffect(() => {
    aplicarFiltros();
  }, [vagas, searchTerm, filtroEspecializacao, filtroModalidade, filtroNivel]);

  const loadVagas = async () => {
    setLoading(true);
    try {
      const data = await getVagas();
      setVagas(data);

      // Verificar candidaturas para todas as vagas
      const candidaturasChecks = await Promise.all(
        data.map(async (vaga) => {
          const jaCandidatou = await verificarCandidatura(vaga.id, alunoId);
          console.log("[DEBUG] Vaga:", vaga.id, "Aluno:", alunoId, "jaCandidatou:", jaCandidatou);
          return { vagaId: vaga.id, jaCandidatou };
        })
      );

      const candidaturasRecord: Record<number, boolean> = {};
      candidaturasChecks.forEach(({ vagaId, jaCandidatou }) => {
        candidaturasRecord[vagaId] = jaCandidatou;
      });
      setCandidaturasMap(candidaturasRecord);
    } catch (error) {
      console.error("Erro ao carregar vagas:", error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar as vagas",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const aplicarFiltros = () => {
    let resultado = [...vagas];

    // Filtro por texto de busca
    if (searchTerm) {
      resultado = resultado.filter(
        (vaga) =>
          vaga.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
          vaga.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
          vaga.nomeEmpresa.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por especialização
    if (filtroEspecializacao !== "all") {
      resultado = resultado.filter(
        (vaga) => vaga.especializacao === filtroEspecializacao
      );
    }

    // Filtro por modalidade
    if (filtroModalidade !== "all") {
      resultado = resultado.filter(
        (vaga) => vaga.modalidade === filtroModalidade
      );
    }

    // Filtro por nível
    if (filtroNivel !== "all") {
      resultado = resultado.filter(
        (vaga) => vaga.nivelExperiencia === filtroNivel
      );
    }

    setVagasFiltradas(resultado);
  };

  const handleCandidatar = async () => {
    if (!selectedVaga) return;

    try {
      const resultado = await candidatarVaga(
        {
          vagaId: selectedVaga.id,
          cartaApresentacao,
          curriculoUrl,
        },
        alunoId
      );

      if (resultado.success) {
        toast({
          title: "Sucesso!",
          description: resultado.mensagem,
        });

        // Atualizar mapa de candidaturas
        setCandidaturasMap((prev) => ({
          ...prev,
          [selectedVaga.id]: true,
        }));

        // Recarregar candidaturas para garantir atualização
        await loadVagas();

        setIsDialogOpen(false);
        setCartaApresentacao("");
        setCurriculoUrl("");
        setSelectedVaga(null);
      } else {
        toast({
          title: resultado.jaCandidatou ? "Atenção" : "Erro",
          description: resultado.mensagem,
          variant: resultado.jaCandidatou ? "default" : "destructive",
        });
      }
    } catch {
      toast({
        title: "Erro",
        description: "Não foi possível enviar a candidatura",
        variant: "destructive",
      });
    }
  };

  const formatSalario = (min?: number, max?: number) => {
    if (!min && !max) return "A combinar";
    const formatter = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
    if (min && max)
      return `${formatter.format(min)} - ${formatter.format(max)}`;
    if (min) return `A partir de ${formatter.format(min)}`;
    return `Até ${formatter.format(max!)}`;
  };

  const formatData = (data: string) => {
    return new Date(data).toLocaleDateString("pt-BR");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-600">Carregando vagas...</p>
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
              placeholder="Buscar vagas por título, descrição ou empresa..."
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

          <Select value={filtroModalidade} onValueChange={setFiltroModalidade}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Modalidade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas Modalidades</SelectItem>
              <SelectItem value="Presencial">Presencial</SelectItem>
              <SelectItem value="Remoto">Remoto</SelectItem>
              <SelectItem value="Híbrido">Híbrido</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filtroNivel} onValueChange={setFiltroNivel}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Nível" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos Níveis</SelectItem>
              <SelectItem value="Júnior">Júnior</SelectItem>
              <SelectItem value="Pleno">Pleno</SelectItem>
              <SelectItem value="Sênior">Sênior</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="text-sm text-gray-600">
        {vagasFiltradas.length}{" "}
        {vagasFiltradas.length === 1 ? "vaga encontrada" : "vagas encontradas"}
      </div>

      {/* Lista de vagas */}
      {vagasFiltradas.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Briefcase className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500">
              Nenhuma vaga encontrada com os filtros selecionados
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {vagasFiltradas.map((vaga) => {
            const jaCandidatou = candidaturasMap[vaga.id] || false;

            return (
              <Card key={vaga.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        {vaga.titulo}
                      </CardTitle>
                      <p className="text-sm text-gray-600 font-medium">
                        {vaga.nomeEmpresa}
                      </p>
                    </div>
                    <Badge
                      variant={
                        vaga.status === "Ativa" ? "default" : "secondary"
                      }
                      className="bg-[#00008b]"
                    >
                      {vaga.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4 line-clamp-3">
                    {vaga.descricao}
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Briefcase className="w-4 h-4 text-[#00008b]" />
                      <span>{vaga.especializacao}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-[#00008b]" />
                      <span>{vaga.modalidade}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-[#00008b]" />
                      <span>{formatData(vaga.dataCriacao)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <DollarSign className="w-4 h-4 text-[#00008b]" />
                      <span>
                        {formatSalario(vaga.salarioMin, vaga.salarioMax)}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-4">
                    <Badge variant="outline">{vaga.nivelExperiencia}</Badge>
                    <Badge variant="outline">{vaga.tipoContrato}</Badge>
                    {vaga.localizacao && (
                      <Badge variant="outline">{vaga.localizacao}</Badge>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t">
                    <span className="text-sm text-gray-600">
                      {vaga.totalCandidaturas}{" "}
                      {vaga.totalCandidaturas === 1
                        ? "candidato"
                        : "candidatos"}
                    </span>
                    {jaCandidatou ? (
                      <Button disabled className="bg-green-600">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Candidato
                      </Button>
                    ) : (
                      <Button
                        onClick={() => {
                          setSelectedVaga(vaga);
                          setIsDialogOpen(true);
                        }}
                        className="bg-[#00008b] hover:bg-blue-700"
                      >
                        Candidate-se
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Dialog de Candidatura */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Candidatar-se à Vaga</DialogTitle>
          </DialogHeader>

          {selectedVaga && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-lg">{selectedVaga.titulo}</h3>
                <p className="text-sm text-gray-600">
                  {selectedVaga.nomeEmpresa}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Carta de Apresentação (opcional)
                </label>
                <Textarea
                  placeholder="Conte um pouco sobre você e por que deseja trabalhar nesta vaga..."
                  value={cartaApresentacao}
                  onChange={(e) => setCartaApresentacao(e.target.value)}
                  rows={5}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  URL do Currículo (opcional)
                </label>
                <Input
                  placeholder="https://..."
                  value={curriculoUrl}
                  onChange={(e) => setCurriculoUrl(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false);
                    setCartaApresentacao("");
                    setCurriculoUrl("");
                    setSelectedVaga(null);
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleCandidatar}
                  className="bg-[#00008b] hover:bg-blue-700"
                >
                  Enviar Candidatura
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Toast */}
      {showToast && (
        <div
          className={`fixed bottom-4 right-4 p-4 rounded shadow-lg ${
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

export default VagasListComponent;
