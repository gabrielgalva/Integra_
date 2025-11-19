"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Briefcase,
  TrendingUp,
  Award,
  Calendar,
  MapPin,
} from "lucide-react";
import { getDashboardEmpresa, DashboardEmpresaDTO } from "@/services/dashboard";

export default function CompanyPage() {
  const [dashboard, setDashboard] = useState<DashboardEmpresaDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarDashboard();
  }, []);

  async function carregarDashboard() {
    setLoading(true);
    const empresaId = localStorage.getItem("userId");

    if (empresaId) {
      const dados = await getDashboardEmpresa(parseInt(empresaId));
      setDashboard(dados);
    }
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-gray-600">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-gray-600">Nenhum dado disponível</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#00008b]">
          Dashboard de Talentos
        </h1>
        <p className="text-gray-600">
          Gerencie suas vagas e encontre os melhores candidatos
        </p>
      </div>

      {/* Estatísticas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Vagas Ativas</p>
                <p className="text-3xl font-bold">{dashboard.vagasAtivas}</p>
              </div>
              <Briefcase className="w-12 h-12 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Total de Candidaturas</p>
                <p className="text-3xl font-bold">
                  {dashboard.totalCandidaturas}
                </p>
              </div>
              <Users className="w-12 h-12 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Candidatos Pendentes</p>
                <p className="text-3xl font-bold">
                  {dashboard.candidatosPendentes}
                </p>
              </div>
              <TrendingUp className="w-12 h-12 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Talentos Top</p>
                <p className="text-3xl font-bold">
                  {dashboard.melhoresCandidatos?.length || 0}
                </p>
              </div>
              <Award className="w-12 h-12 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vagas Recentes */}
      <div>
        <h2 className="text-2xl font-bold text-[#00008b] mb-4">
          Vagas Mais Recentes
        </h2>
        <div className="grid gap-4">
          {dashboard.vagasRecentes && dashboard.vagasRecentes.length > 0 ? (
            dashboard.vagasRecentes.map((vaga) => (
              <Card key={vaga.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {vaga.titulo}
                      </h3>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {vaga.modalidade}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {vaga.nivelExperiencia}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(vaga.dataCriacao).toLocaleDateString(
                            "pt-BR"
                          )}
                        </span>
                      </div>
                      <p className="text-gray-700 line-clamp-2 mb-3">
                        {vaga.descricao}
                      </p>
                      <div className="flex gap-2">
                        <Badge className="bg-blue-100 text-blue-800">
                          {vaga.especializacao}
                        </Badge>
                        <Badge variant="outline">{vaga.tipoContrato}</Badge>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-sm text-gray-600">Candidatos</div>
                      <div className="text-2xl font-bold text-[#00008b]">
                        {vaga.totalCandidaturas}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Nenhuma vaga cadastrada
                </h3>
                <p className="text-gray-600">
                  Comece criando sua primeira vaga na aba &quot;Gerenciar
                  Vagas&quot;
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Top Candidatos */}
      <div>
        <h2 className="text-2xl font-bold text-[#00008b] mb-4">
          Melhores Candidatos
        </h2>
        <div className="grid gap-4">
          {dashboard.melhoresCandidatos &&
          dashboard.melhoresCandidatos.length > 0 ? (
            dashboard.melhoresCandidatos.map((candidato) => (
              <Card
                key={candidato.alunoId}
                className="hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {candidato.nome}
                      </h3>
                      {candidato.especializacao && (
                        <Badge className="mt-2 bg-purple-100 text-purple-800">
                          {candidato.especializacao}
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <Award className="w-5 h-5 text-yellow-500 mb-1" />
                      <div className="text-lg font-bold text-[#00008b]">
                        {candidato.pontuacao}
                      </div>
                      <div className="text-xs text-gray-500">pontos</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Nenhum candidato disponível
                </h3>
                <p className="text-gray-600">
                  Os melhores candidatos aparecerão aqui quando houver
                  candidaturas
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
