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
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Calendar,
  Check,
} from "lucide-react";
import {
  getVagas,
  candidatarVaga,
  VagaDTO,
  CandidaturaDTO,
} from "@/services/vagas";

const JobSearch: React.FC = () => {
  const [vagas, setVagas] = useState<VagaDTO[]>([]);
  const [vagasFiltradas, setVagasFiltradas] = useState<VagaDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState("");
  const [especializacao, setEspecializacao] = useState<string>("todas");
  const [nivelExperiencia, setNivelExperiencia] = useState<string>("todos");
  const [candidaturasEnviadas] = useState<Set<number>>(new Set());

  useEffect(() => {
    carregarVagas();
  }, []);

  useEffect(() => {
    filtrarVagas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busca, especializacao, nivelExperiencia, vagas]);

  async function carregarVagas() {
    setLoading(true);
    const vagas = await getVagas();
    setVagas(vagas);
    setVagasFiltradas(vagas);
    setLoading(false);
  }

  function filtrarVagas() {
    let resultado = [...vagas];

    if (busca) {
      const buscaLower = busca.toLowerCase();
      resultado = resultado.filter(
        (v) =>
          v.titulo.toLowerCase().includes(buscaLower) ||
          v.descricao.toLowerCase().includes(buscaLower) ||
          v.nomeEmpresa.toLowerCase().includes(buscaLower)
      );
    }

    if (especializacao && especializacao !== "todas") {
      resultado = resultado.filter((v) => v.especializacao === especializacao);
    }

    if (nivelExperiencia && nivelExperiencia !== "todos") {
      resultado = resultado.filter(
        (v) => v.nivelExperiencia === nivelExperiencia
      );
    }

    setVagasFiltradas(resultado);
  }

  async function handleCandidatar(vagaId: number) {
    const alunoId = localStorage.getItem("userId");
    if (!alunoId) {
      alert("Você precisa estar logado para se candidatar");
      return;
    }

    if (
      confirm(
        "Deseja se candidatar a esta vaga? Certifique-se de que seu perfil está atualizado."
      )
    ) {
      const candidatura: CandidaturaDTO = {
        vagaId: vagaId,
        cartaApresentacao: "",
        curriculoUrl: "",
      };

      const resultado = await candidatarVaga(candidatura, parseInt(alunoId));
      if (resultado.sucesso) {
        alert("Candidatura enviada com sucesso!");
        carregarVagas();
      } else {
        alert(resultado.mensagem || "Erro ao enviar candidatura");
      }
    }
  }

  const especializacoes = Array.from(
    new Set(vagas.map((v) => v.especializacao))
  );
  const niveis = Array.from(new Set(vagas.map((v) => v.nivelExperiencia)));

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Carregando vagas...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-[#00008b]">
            Buscar Vagas
          </CardTitle>
          <p className="text-gray-600 mt-1">
            Encontre oportunidades que combinem com seu perfil
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-3">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar por título, empresa ou descrição..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={especializacao} onValueChange={setEspecializacao}>
              <SelectTrigger>
                <SelectValue placeholder="Especialização" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas as especializações</SelectItem>
                {especializacoes.map((esp) => (
                  <SelectItem key={esp} value={esp}>
                    {esp}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={nivelExperiencia}
              onValueChange={setNivelExperiencia}
            >
              <SelectTrigger>
                <SelectValue placeholder="Nível de Experiência" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os níveis</SelectItem>
                {niveis.map((nivel) => (
                  <SelectItem key={nivel} value={nivel}>
                    {nivel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              onClick={() => {
                setBusca("");
                setEspecializacao("todas");
                setNivelExperiencia("todos");
              }}
            >
              Limpar Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resultados */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {vagasFiltradas.length}{" "}
            {vagasFiltradas.length === 1
              ? "vaga encontrada"
              : "vagas encontradas"}
          </h2>
        </div>

        {vagasFiltradas.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhuma vaga encontrada
              </h3>
              <p className="text-gray-600">
                Tente ajustar os filtros para ver mais resultados
              </p>
            </CardContent>
          </Card>
        ) : (
          vagasFiltradas.map((vaga) => (
            <Card key={vaga.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-xl font-bold text-[#00008b] mb-1">
                        {vaga.titulo}
                      </h3>
                      <p className="text-gray-700 font-medium">
                        {vaga.nomeEmpresa}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{vaga.especializacao}</Badge>
                      <Badge variant="outline">{vaga.nivelExperiencia}</Badge>
                      {vaga.status === "Ativa" && (
                        <Badge className="bg-green-100 text-green-800">
                          Ativa
                        </Badge>
                      )}
                    </div>

                    <p className="text-gray-600 line-clamp-2">
                      {vaga.descricao}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                      {vaga.localizacao && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{vaga.localizacao}</span>
                        </div>
                      )}
                      {vaga.salarioMin && vaga.salarioMax && (
                        <div className="flex items-center gap-2 text-green-600 font-semibold">
                          <DollarSign className="w-5 h-5" />
                          R$ {vaga.salarioMin.toLocaleString()} - R${" "}
                          {vaga.salarioMax.toLocaleString()}
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>
                          Publicada em{" "}
                          {new Date(vaga.dataCriacao).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {vaga.requisitos && (
                      <div className="mt-2">
                        <p className="text-sm font-semibold text-gray-700 mb-1">
                          Requisitos:
                        </p>
                        <p className="text-sm text-gray-600">
                          {vaga.requisitos}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 md:min-w-[180px]">
                    {candidaturasEnviadas.has(vaga.id) ? (
                      <Button disabled className="bg-green-600">
                        <Check className="w-4 h-4 mr-2" />
                        Candidatura Enviada
                      </Button>
                    ) : (
                      <Button
                        onClick={() => handleCandidatar(vaga.id)}
                        className="bg-[#00008b] hover:bg-[#000066]"
                      >
                        Candidatar-se
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default JobSearch;
