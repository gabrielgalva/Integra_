"use client";

import { useState, useEffect, useCallback } from "react";
import { getVagas, candidatarVaga, VagaDTO } from "@/services/vagas";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Briefcase, MapPin, DollarSign, Building } from "lucide-react";

export default function VagasIntegradas() {
  const [vagas, setVagas] = useState<VagaDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    especializacao: "",
    modalidade: "",
    nivelExperiencia: "",
  });
  const [candidaturaDialog, setCandidaturaDialog] = useState<number | null>(
    null
  );
  const [cartaApresentacao, setCartaApresentacao] = useState("");
  const [enviando, setEnviando] = useState(false);

  const carregarVagas = useCallback(async () => {
    setLoading(true);
    const dados = await getVagas(
      filtros.especializacao || undefined,
      filtros.modalidade || undefined,
      filtros.nivelExperiencia || undefined
    );
    setVagas(dados);
    setLoading(false);
  }, [filtros.especializacao, filtros.modalidade, filtros.nivelExperiencia]);

  useEffect(() => {
    carregarVagas();
  }, [carregarVagas]);

  async function handleCandidatar(vagaId: number) {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Você precisa estar logado para se candidatar");
      return;
    }

    setEnviando(true);
    const resultado = await candidatarVaga(
      { vagaId, cartaApresentacao },
      parseInt(userId)
    );

    if (resultado.mensagem) {
      alert(resultado.mensagem);
      setCandidaturaDialog(null);
      setCartaApresentacao("");
    }
    setEnviando(false);
  }

  const formatSalario = (valor?: number) => {
    if (!valor) return "";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(valor);
  };

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#00008b] mb-4">
          Vagas de Tecnologia
        </h1>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Especialização
            </label>
            <select
              className="w-full p-2 border rounded-lg"
              value={filtros.especializacao}
              onChange={(e) =>
                setFiltros({ ...filtros, especializacao: e.target.value })
              }
            >
              <option value="">Todas</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Database">Database</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Modalidade</label>
            <select
              className="w-full p-2 border rounded-lg"
              value={filtros.modalidade}
              onChange={(e) =>
                setFiltros({ ...filtros, modalidade: e.target.value })
              }
            >
              <option value="">Todas</option>
              <option value="Remoto">Remoto</option>
              <option value="Presencial">Presencial</option>
              <option value="Híbrido">Híbrido</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Nível</label>
            <select
              className="w-full p-2 border rounded-lg"
              value={filtros.nivelExperiencia}
              onChange={(e) =>
                setFiltros({ ...filtros, nivelExperiencia: e.target.value })
              }
            >
              <option value="">Todos</option>
              <option value="Estágio">Estágio</option>
              <option value="Junior">Júnior</option>
              <option value="Pleno">Pleno</option>
              <option value="Senior">Sênior</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Carregando vagas...</p>
        </div>
      ) : vagas.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Nenhuma vaga encontrada</p>
        </div>
      ) : (
        <div className="space-y-4">
          {vagas.map((vaga) => (
            <Card key={vaga.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">
                      {vaga.titulo}
                    </CardTitle>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="secondary">{vaga.especializacao}</Badge>
                      <Badge variant="outline">{vaga.nivelExperiencia}</Badge>
                      <Badge>{vaga.modalidade}</Badge>
                      <Badge variant="outline">{vaga.tipoContrato}</Badge>
                    </div>
                    <CardDescription className="line-clamp-2">
                      {vaga.descricao}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Building className="w-4 h-4 text-gray-600" />
                    <span className="font-medium">{vaga.nomeEmpresa}</span>
                  </div>
                  {vaga.localizacao && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-gray-600" />
                      <span>{vaga.localizacao}</span>
                    </div>
                  )}
                  {(vaga.salarioMin || vaga.salarioMax) && (
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-600" />
                      <span>
                        {vaga.salarioMin && vaga.salarioMax
                          ? `${formatSalario(
                              vaga.salarioMin
                            )} - ${formatSalario(vaga.salarioMax)}`
                          : vaga.salarioMin
                          ? `A partir de ${formatSalario(vaga.salarioMin)}`
                          : `Até ${formatSalario(vaga.salarioMax)}`}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="w-4 h-4 text-gray-600" />
                    <span>{vaga.totalCandidaturas} candidaturas</span>
                  </div>
                </div>

                <Dialog
                  open={candidaturaDialog === vaga.id}
                  onOpenChange={(open) => !open && setCandidaturaDialog(null)}
                >
                  <DialogTrigger asChild>
                    <Button
                      className="w-full bg-[#00008b] hover:bg-blue-800"
                      onClick={() => setCandidaturaDialog(vaga.id)}
                    >
                      Candidatar-se
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>
                        Candidatar-se para {vaga.titulo}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Carta de Apresentação (opcional)
                        </label>
                        <Textarea
                          placeholder="Conte por que você é o candidato ideal..."
                          value={cartaApresentacao}
                          onChange={(e) => setCartaApresentacao(e.target.value)}
                          rows={6}
                        />
                      </div>
                      <Button
                        className="w-full bg-[#00008b] hover:bg-blue-800"
                        onClick={() => handleCandidatar(vaga.id)}
                        disabled={enviando}
                      >
                        {enviando ? "Enviando..." : "Enviar Candidatura"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
