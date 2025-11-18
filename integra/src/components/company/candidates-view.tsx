"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, Award, ExternalLink, Github, Linkedin } from "lucide-react";
import {
  getMinhasVagas,
  getCandidatosVaga,
  VagaDTO,
  CandidatoResumoDTO,
} from "@/services/vagas";

const CandidatesView: React.FC = () => {
  const [vagas, setVagas] = useState<VagaDTO[]>([]);
  const [vagaSelecionada, setVagaSelecionada] = useState<number | null>(null);
  const [candidatos, setCandidatos] = useState<CandidatoResumoDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarVagas();
  }, []);

  useEffect(() => {
    if (vagaSelecionada) {
      carregarCandidatos(vagaSelecionada);
    }
  }, [vagaSelecionada]);

  async function carregarVagas() {
    setLoading(true);
    const empresaId = localStorage.getItem("userId");
    if (!empresaId) return;

    const dados = await getMinhasVagas(parseInt(empresaId));
    setVagas(dados);
    if (dados.length > 0) {
      setVagaSelecionada(dados[0].id);
    }
    setLoading(false);
  }

  async function carregarCandidatos(vagaId: number) {
    const dados = await getCandidatosVaga(vagaId);
    setCandidatos(dados);
  }

  const vagaAtual = vagas.find((v) => v.id === vagaSelecionada);

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Carregando candidatos...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-[#00008b]">
            Candidatos das Vagas
          </CardTitle>
          <p className="text-gray-600 mt-1">
            Visualize e analise os candidatos que se inscreveram nas suas vagas
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Seletor de Vaga */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              Selecione a vaga
            </label>
            <Select
              value={vagaSelecionada?.toString()}
              onValueChange={(value) => setVagaSelecionada(parseInt(value))}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Escolha uma vaga" />
              </SelectTrigger>
              <SelectContent>
                {vagas.map((vaga) => (
                  <SelectItem key={vaga.id} value={vaga.id.toString()}>
                    {vaga.titulo} ({vaga.totalCandidaturas || 0} candidatos)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Informações da Vaga Selecionada */}
          {vagaAtual && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Título</p>
                <p className="font-semibold">{vagaAtual.titulo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Área</p>
                <Badge variant="secondary">{vagaAtual.especializacao}</Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600">Nível</p>
                <p className="font-medium">{vagaAtual.nivelExperiencia}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Candidatos</p>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-blue-600" />
                  <p className="font-semibold text-blue-600">
                    {vagaAtual.totalCandidaturas || 0}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Lista de Candidatos */}
          {candidatos.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhum candidato ainda
              </h3>
              <p className="text-gray-600">
                Aguardando candidaturas para esta vaga
              </p>
            </div>
          ) : (
            <div>
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Candidatos Inscritos ({candidatos.length})
              </h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Especialização</TableHead>
                    <TableHead>Pontuação</TableHead>
                    <TableHead>Redes Sociais</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {candidatos.map((candidato) => (
                    <TableRow key={candidato.alunoId}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{candidato.nome}</p>
                          <p className="text-sm text-gray-500">
                            ID: {candidato.alunoId}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {candidato.especializacao ? (
                          <Badge variant="outline">
                            {candidato.especializacao}
                          </Badge>
                        ) : (
                          <span className="text-gray-400">Não informado</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-yellow-500" />
                          <span className="font-semibold">
                            {candidato.pontuacao}
                          </span>
                          <span className="text-sm text-gray-500">pontos</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {candidato.linkedIn && (
                            <a
                              href={candidato.linkedIn}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <Linkedin className="w-5 h-5" />
                            </a>
                          )}
                          {candidato.gitHub && (
                            <a
                              href={candidato.gitHub}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-700 hover:text-gray-900"
                            >
                              <Github className="w-5 h-5" />
                            </a>
                          )}
                          {!candidato.linkedIn && !candidato.gitHub && (
                            <span className="text-gray-400 text-sm">
                              Não informado
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-[#00008b]"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Ver Perfil
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Estatísticas */}
      {candidatos.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              Estatísticas dos Candidatos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">
                  Total de Candidatos
                </p>
                <p className="text-3xl font-bold text-[#00008b]">
                  {candidatos.length}
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Pontuação Média</p>
                <p className="text-3xl font-bold text-green-600">
                  {(
                    candidatos.reduce((acc, c) => acc + c.pontuacao, 0) /
                    candidatos.length
                  ).toFixed(1)}
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Melhor Candidato</p>
                <p className="text-xl font-bold text-purple-600">
                  {
                    candidatos.sort((a, b) => b.pontuacao - a.pontuacao)[0]
                      ?.nome
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CandidatesView;
