"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Award, CheckCircle, XCircle, FileText, User } from "lucide-react";
import {
  CandidaturaPendenteDTO,
  getCandidaturasPendentesAvaliacao,
  criarAvaliacaoPortfolio,
  CreateAvaliacaoPortfolioDTO,
  getInscritosProjetos,
  getInscritosCursos,
  InscritoProjetoDTO,
  InscritoCursoDTO,
} from "@/services/avaliacoes";

interface AvaliacaoPortfolioProps {
  universidadeId: number;
}

const AvaliacaoPortfolio: React.FC<AvaliacaoPortfolioProps> = ({
  universidadeId,
}) => {
  const [candidaturas, setCandidaturas] = useState<CandidaturaPendenteDTO[]>(
    []
  );
  const [inscritosProjetos, setInscritosProjetos] = useState<
    InscritoProjetoDTO[]
  >([]);
  const [inscritosCursos, setInscritosCursos] = useState<InscritoCursoDTO[]>(
    []
  );
  const [selectedCandidatura, setSelectedCandidatura] =
    useState<CandidaturaPendenteDTO | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [avaliacao, setAvaliacao] = useState({
    nota: 50,
    comentario: "",
    aprovado: false,
  });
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

  const loadCandidaturas = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getCandidaturasPendentesAvaliacao(universidadeId);
      setCandidaturas(data);
    } catch (error) {
      console.error("Erro ao carregar candidaturas:", error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar as candidaturas pendentes",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [universidadeId]);

  const loadInscritosProjetos = useCallback(async () => {
    try {
      const data = await getInscritosProjetos(universidadeId);
      setInscritosProjetos(data);
    } catch (error) {
      console.error("Erro ao carregar inscritos em projetos:", error);
    }
  }, [universidadeId]);

  const loadInscritosCursos = useCallback(async () => {
    try {
      const data = await getInscritosCursos(universidadeId);
      setInscritosCursos(data);
    } catch (error) {
      console.error("Erro ao carregar inscritos em cursos:", error);
    }
  }, [universidadeId]);

  useEffect(() => {
    loadCandidaturas();
    loadInscritosProjetos();
    loadInscritosCursos();
  }, [universidadeId, loadCandidaturas, loadInscritosProjetos, loadInscritosCursos]);

  const handleAvaliar = (candidatura: CandidaturaPendenteDTO) => {
    setSelectedCandidatura(candidatura);
    setAvaliacao({ nota: 50, comentario: "", aprovado: false });
    setIsDialogOpen(true);
  };

  const handleSubmitAvaliacao = async () => {
    if (!selectedCandidatura) return;

    try {
      const avaliacaoData: CreateAvaliacaoPortfolioDTO = {
        candidaturaId: selectedCandidatura.candidaturaId,
        nota: avaliacao.nota,
        comentario: avaliacao.comentario,
        aprovado: avaliacao.aprovado,
      };

      await criarAvaliacaoPortfolio(avaliacaoData);

      toast({
        title: "Sucesso!",
        description: "Avaliação enviada com sucesso",
      });

      setIsDialogOpen(false);
      setSelectedCandidatura(null);
      loadCandidaturas();
    } catch (error: unknown) {
      toast({
        title: "Erro",
        description:
          error instanceof Error
            ? error.message
            : "Não foi possível enviar a avaliação",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-6 h-6 text-[#00008b]" />
            Avaliação de Portfólios
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-4">
            Avalie os alunos que se candidataram a vagas para ajudar as empresas
            na seleção.
          </p>

          {loading ? (
            <div className="text-center py-8">
              <p className="text-gray-500">Carregando candidaturas...</p>
            </div>
          ) : candidaturas.length +
              inscritosProjetos.length +
              inscritosCursos.length ===
            0 ? (
            <div className="text-center py-8 text-gray-500">
              <Award className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p>Nenhuma inscrição pendente de avaliação</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Aluno</TableHead>
                  <TableHead>Especialização</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Nome</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {candidaturas.map((candidatura) => (
                  <TableRow key={"vaga-" + candidatura.candidaturaId}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        {candidatura.nomeAluno}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {candidatura.especializacaoAluno || "N/A"}
                      </Badge>
                    </TableCell>
                    <TableCell>Vaga</TableCell>
                    <TableCell>{candidatura.tituloVaga}</TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {formatDate(candidatura.dataCandidatura)}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        onClick={() => handleAvaliar(candidatura)}
                        className="bg-[#00008b] hover:bg-blue-700"
                      >
                        Avaliar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {inscritosProjetos.map((inscrito) => (
                  <TableRow key={"projeto-" + inscrito.inscricaoId}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        {inscrito.nomeAluno}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {inscrito.especializacaoAluno || "N/A"}
                      </Badge>
                    </TableCell>
                    <TableCell>Projeto</TableCell>
                    <TableCell>{inscrito.nomeProjeto}</TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {formatDate(inscrito.dataInscricao)}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        disabled
                        title="Avaliação de projetos ainda não implementada"
                        className="bg-gray-300 text-gray-500 cursor-not-allowed"
                      >
                        Avaliar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {inscritosCursos.map((inscrito) => (
                  <TableRow key={"curso-" + inscrito.inscricaoId}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        {inscrito.nomeAluno}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {inscrito.especializacaoAluno || "N/A"}
                      </Badge>
                    </TableCell>
                    <TableCell>Curso</TableCell>
                    <TableCell>{inscrito.nomeCurso}</TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {formatDate(inscrito.dataInscricao)}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        disabled
                        title="Avaliação de cursos ainda não implementada"
                        className="bg-gray-300 text-gray-500 cursor-not-allowed"
                      >
                        Avaliar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Dialog de Avaliação */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#00008b]" />
              Avaliar Candidatura
            </DialogTitle>
          </DialogHeader>

          {selectedCandidatura && (
            <div className="space-y-6">
              {/* Informações da Candidatura */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="font-semibold">Aluno:</span>
                  <span>{selectedCandidatura.nomeAluno}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Vaga:</span>
                  <span>{selectedCandidatura.tituloVaga}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Empresa:</span>
                  <span>{selectedCandidatura.nomeEmpresa}</span>
                </div>
                {selectedCandidatura.cartaApresentacao && (
                  <div className="mt-4">
                    <span className="font-semibold">
                      Carta de Apresentação:
                    </span>
                    <p className="text-sm text-gray-600 mt-2">
                      {selectedCandidatura.cartaApresentacao}
                    </p>
                  </div>
                )}
                {selectedCandidatura.curriculoUrl && (
                  <div className="mt-2">
                    <a
                      href={selectedCandidatura.curriculoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                    >
                      <FileText className="w-4 h-4" />
                      Ver Currículo
                    </a>
                  </div>
                )}
              </div>

              {/* Formulário de Avaliação */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="nota">Nota (0-100)</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <Input
                      id="nota"
                      type="range"
                      min="0"
                      max="100"
                      value={avaliacao.nota}
                      onChange={(e) =>
                        setAvaliacao({
                          ...avaliacao,
                          nota: parseInt(e.target.value),
                        })
                      }
                      className="flex-1"
                    />
                    <span className="text-2xl font-bold text-[#00008b] min-w-[60px]">
                      {avaliacao.nota}
                    </span>
                  </div>
                </div>

                <div>
                  <Label htmlFor="comentario">Comentário (opcional)</Label>
                  <Textarea
                    id="comentario"
                    placeholder="Adicione comentários sobre a avaliação do portfólio..."
                    value={avaliacao.comentario}
                    onChange={(e) =>
                      setAvaliacao({ ...avaliacao, comentario: e.target.value })
                    }
                    rows={4}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label>Resultado da Avaliação</Label>
                  <div className="flex gap-4 mt-2">
                    <Button
                      type="button"
                      variant={avaliacao.aprovado ? "default" : "outline"}
                      onClick={() =>
                        setAvaliacao({ ...avaliacao, aprovado: true })
                      }
                      className={`flex-1 ${
                        avaliacao.aprovado
                          ? "bg-green-600 hover:bg-green-700"
                          : ""
                      }`}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Aprovar
                    </Button>
                    <Button
                      type="button"
                      variant={!avaliacao.aprovado ? "default" : "outline"}
                      onClick={() =>
                        setAvaliacao({ ...avaliacao, aprovado: false })
                      }
                      className={`flex-1 ${
                        !avaliacao.aprovado ? "bg-red-600 hover:bg-red-700" : ""
                      }`}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reprovar
                    </Button>
                  </div>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex justify-end gap-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false);
                    setSelectedCandidatura(null);
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSubmitAvaliacao}
                  className="bg-[#00008b] hover:bg-blue-700"
                >
                  Enviar Avaliação
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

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

export default AvaliacaoPortfolio;
