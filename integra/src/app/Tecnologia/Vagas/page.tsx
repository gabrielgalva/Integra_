"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/header/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
  DialogFooter,
} from "@/components/ui/dialog";
import {
  MapPin,
  Briefcase,
  Clock,
  Building,
  Send,
  CheckCircle,
  Filter,
  DollarSign,
} from "lucide-react";
import { getVagas, candidatarVaga, verificarCandidatura, VagaDTO } from "@/services/vagas";
import { Badge } from "@/components/ui/badge";

export default function VagasTecnologia() {
  const links = [
    { href: "/Tecnologia/Curso", label: "Cursos" },
    { href: "/Tecnologia/Ranking", label: "Ranking" },
    { href: "/Tecnologia/Projetos", label: "Projetos" },
    { href: "/Tecnologia/Vagas", label: "Vagas" },
  ];

  const [vagas, setVagas] = useState<VagaDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<VagaDTO | null>(null);
  const [showApplicationDialog, setShowApplicationDialog] = useState(false);
  const [cartaApresentacao, setCartaApresentacao] = useState("");
  const [applied, setApplied] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [filterArea, setFilterArea] = useState<string>("Todas");
  const [filterLevel, setFilterLevel] = useState<string>("Todos");
  const [filterModalidade, setFilterModalidade] = useState<string>("Todas");
  const [candidaturasMap, setCandidaturasMap] = useState<Record<number, boolean>>({});

  const carregarVagas = React.useCallback(async () => {
    setLoading(true);
    const dados = await getVagas(
      filterArea !== "Todas" ? filterArea : undefined,
      filterModalidade !== "Todas" ? filterModalidade : undefined,
      filterLevel !== "Todos" ? filterLevel : undefined
    );
    setVagas(dados);
    setLoading(false);
  }, [filterArea, filterLevel, filterModalidade]);

  useEffect(() => {
    carregarVagas();
  }, [carregarVagas]);

  useEffect(() => {
    // Após carregar vagas, verificar candidaturas
    const alunoId = localStorage.getItem("userId");
    if (!alunoId || vagas.length === 0) return;
    (async () => {
      const checks = await Promise.all(
        vagas.map(async (vaga) => {
          const jaCandidatou = await verificarCandidatura(vaga.id, parseInt(alunoId));
          return { vagaId: vaga.id, jaCandidatou };
        })
      );
      const candidaturasRecord: Record<number, boolean> = {};
      checks.forEach(({ vagaId, jaCandidatou }) => {
        candidaturasRecord[vagaId] = jaCandidatou;
      });
      setCandidaturasMap(candidaturasRecord);
    })();
  }, [vagas]);

  const handleApply = (job: VagaDTO) => {
    setSelectedJob(job);
    setShowApplicationDialog(true);
    setApplied(false);
    setCartaApresentacao("");
  };

  const submitApplication = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Você precisa estar logado para se candidatar");
      return;
    }

    if (!selectedJob) return;

    setEnviando(true);
    const resultado = await candidatarVaga(
      {
        vagaId: selectedJob.id,
        cartaApresentacao: cartaApresentacao,
      },
      parseInt(userId)
    );

    if (resultado.mensagem) {
      setApplied(true);
    }
    setEnviando(false);
  };

  const formatSalary = (value?: number) => {
    if (!value) return "";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getAreaColor = (area: string) => {
    switch (area) {
      case "Frontend":
        return "bg-blue-100 text-blue-800";
      case "Backend":
        return "bg-green-100 text-green-800";
      case "Database":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const calcularDiasPublicado = (dataCriacao: string) => {
    const dias = Math.ceil(
      (Date.now() - new Date(dataCriacao).getTime()) / (1000 * 60 * 60 * 24)
    );
    return dias;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={true} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#00008b] mb-2">
            Vagas de Tecnologia
          </h1>
          <p className="text-gray-600">
            Encontre oportunidades nas áreas de Frontend, Backend e Database
          </p>
        </div>

        {/* Filtros */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Filtros</h3>
          </div>
          <div className="flex gap-4 flex-wrap">
            <div className="min-w-[200px]">
              <label className="block text-sm font-medium mb-1">Área</label>
              <Select value={filterArea} onValueChange={setFilterArea}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a área" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todas">Todas as áreas</SelectItem>
                  <SelectItem value="Frontend">Frontend</SelectItem>
                  <SelectItem value="Backend">Backend</SelectItem>
                  <SelectItem value="Database">Database</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-[200px]">
              <label className="block text-sm font-medium mb-1">Nível</label>
              <Select value={filterLevel} onValueChange={setFilterLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o nível" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todos">Todos os níveis</SelectItem>
                  <SelectItem value="Estágio">Estágio</SelectItem>
                  <SelectItem value="Junior">Júnior</SelectItem>
                  <SelectItem value="Pleno">Pleno</SelectItem>
                  <SelectItem value="Senior">Sênior</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-[200px]">
              <label className="block text-sm font-medium mb-1">
                Modalidade
              </label>
              <Select
                value={filterModalidade}
                onValueChange={setFilterModalidade}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a modalidade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todas">Todas</SelectItem>
                  <SelectItem value="Remoto">Remoto</SelectItem>
                  <SelectItem value="Presencial">Presencial</SelectItem>
                  <SelectItem value="Híbrido">Híbrido</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Lista de Vagas */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Carregando vagas...</p>
          </div>
        ) : vagas.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">
              Nenhuma vaga encontrada com os filtros selecionados.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {vagas.map((vaga) => (
              <Card key={vaga.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {vaga.titulo}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <span className="flex items-center gap-1">
                          <Building className="w-4 h-4" />
                          {vaga.nomeEmpresa}
                        </span>
                        {vaga.localizacao && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {vaga.localizacao}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {vaga.tipoContrato}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      {(vaga.salarioMin || vaga.salarioMax) && (
                        <div className="text-lg font-semibold text-[#00008b] mb-1 flex items-center gap-1">
                          <DollarSign className="w-5 h-5" />
                          {vaga.salarioMin && vaga.salarioMax
                            ? `${formatSalary(
                                vaga.salarioMin
                              )} - ${formatSalary(vaga.salarioMax)}`
                            : vaga.salarioMin
                            ? `A partir de ${formatSalary(vaga.salarioMin)}`
                            : `Até ${formatSalary(vaga.salarioMax)}`}
                        </div>
                      )}
                      <div className="text-sm text-gray-500">
                        {vaga.totalCandidaturas} candidaturas
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 line-clamp-2">
                    {vaga.descricao}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge className={getAreaColor(vaga.especializacao)}>
                      {vaga.especializacao}
                    </Badge>
                    <Badge variant="outline">{vaga.nivelExperiencia}</Badge>
                    <Badge variant="outline">{vaga.modalidade}</Badge>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Publicado há {calcularDiasPublicado(vaga.dataCriacao)}{" "}
                      dias
                    </div>
                    {candidaturasMap[vaga.id] ? (
                      <Button disabled className="bg-green-600">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Candidato
                      </Button>
                    ) : (
                      <Button
                        onClick={() => handleApply(vaga)}
                        className="bg-[#00008b] text-white hover:bg-blue-800"
                      >
                        Candidatar-se
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Dialog de Candidatura */}
        <Dialog
          open={showApplicationDialog}
          onOpenChange={setShowApplicationDialog}
        >
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {applied
                  ? "Candidatura Enviada!"
                  : `Candidatar-se para ${selectedJob?.titulo}`}
              </DialogTitle>
            </DialogHeader>

            {applied ? (
              <div className="text-center py-6">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Candidatura enviada com sucesso!
                </h3>
                <p className="text-gray-600">
                  Sua candidatura foi enviada para {selectedJob?.nomeEmpresa}.
                  Você receberá um retorno em breve.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Carta de Apresentação (opcional)
                  </label>
                  <Textarea
                    placeholder="Conte um pouco sobre você e por que está interessado nesta vaga..."
                    value={cartaApresentacao}
                    onChange={(e) => setCartaApresentacao(e.target.value)}
                    rows={6}
                  />
                </div>
              </div>
            )}

            <DialogFooter>
              {applied ? (
                <Button
                  onClick={() => setShowApplicationDialog(false)}
                  className="bg-[#00008b] text-white hover:bg-blue-800"
                >
                  Fechar
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setShowApplicationDialog(false)}
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={submitApplication}
                    disabled={enviando}
                    className="bg-[#00008b] text-white hover:bg-blue-800"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {enviando ? "Enviando..." : "Enviar Candidatura"}
                  </Button>
                </>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
