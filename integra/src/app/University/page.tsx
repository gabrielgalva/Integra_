"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/header/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import UniversityDashboard from "@/components/university/university-dashboard";
import PortfolioEvaluation from "@/components/institution/portfolio-evaluation";
import ProjectCreateShared from "@/components/shared/project-create";
import { getProjetos, ProjetoDTO } from "@/services/projetos";
import {
  GraduationCap,
  BarChart3,
  Users,
  FileText,
  BookOpen,
  Award,
  TrendingUp,
} from "lucide-react";

export default function UniversidadeUnificada() {
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "avaliacoes" | "projetos" | "sobre" | "configuracoes"
  >("dashboard");

  const [projetosTab, setProjetosTab] = useState<"listar" | "criar">("listar");
  const [projetos, setProjetos] = useState<ProjetoDTO[]>([]);
  const [universidadeId, setUniversidadeId] = useState<number | null>(null);

  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (id) setUniversidadeId(Number(id));
  }, []);

  useEffect(() => {
    async function fetchProjetos() {
      if (projetosTab === "listar" && universidadeId) {
        const all = await getProjetos(undefined, undefined, universidadeId);
        setProjetos(all);
      }
    }
    fetchProjetos();
  }, [projetosTab, universidadeId]);

  const links = [
    { href: "/University", label: "Portal Acadêmico" },
    { href: "/Tecnologia", label: "Área de Tecnologia" },
    { href: "/Login", label: "Sair" },
  ];

  const getTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <UniversityDashboard />;
      case "avaliacoes":
        return (
          <div className="p-6">
            <PortfolioEvaluation />
          </div>
        );
      case "projetos":
        return (
          <div className="p-6 max-w-5xl mx-auto">
            <div className="flex gap-4 mb-8 justify-center">
              <button
                className={`px-6 py-2 rounded-t-lg font-semibold border-b-4 transition-colors duration-200 ${
                  projetosTab === "listar"
                    ? "border-[#00008b] text-[#00008b] bg-white shadow"
                    : "border-transparent text-gray-500 bg-gray-100"
                }`}
                onClick={() => setProjetosTab("listar")}
              >
                Projetos Criados
              </button>
              <button
                className={`px-6 py-2 rounded-t-lg font-semibold border-b-4 transition-colors duration-200 ${
                  projetosTab === "criar"
                    ? "border-[#00008b] text-[#00008b] bg-white shadow"
                    : "border-transparent text-gray-500 bg-gray-100"
                }`}
                onClick={() => setProjetosTab("criar")}
              >
                Criar Projeto
              </button>
            </div>
            {projetosTab === "criar" && (
              <div className="bg-white rounded-lg shadow p-6 mb-8 max-w-lg mx-auto">
                <ProjectCreateShared tipoUsuario="universidade" />
              </div>
            )}
            {projetosTab === "listar" && (
              <div className="max-w-3xl mx-auto">
                <h2 className="text-xl font-bold mb-4 text-center">
                  Projetos Criados pela Universidade
                </h2>
                {projetos.length === 0 ? (
                  <div className="text-gray-500 text-center">
                    Nenhum projeto criado ainda.
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-8">
                    {projetos.map((projeto) => (
                      <Card
                        key={projeto.id}
                        className="p-6 bg-white rounded-2xl shadow-lg border-l-8 border-[#00008b] flex flex-col gap-2 hover:scale-[1.02] transition-transform"
                      >
                        <div className="font-bold text-lg text-[#00008b] mb-1">
                          {projeto.titulo}
                        </div>
                        <div className="text-gray-600 text-sm mb-1">
                          {projeto.especializacao} | {projeto.dificuldade}
                        </div>
                        <div className="text-gray-700 text-sm mb-2 line-clamp-3">
                          {projeto.descricao}
                        </div>
                        <div className="flex flex-wrap gap-4 text-xs text-gray-500 mb-2">
                          <span>
                            Vagas: {projeto.vagasOcupadas}/
                            {projeto.vagasDisponiveis}
                          </span>
                          <span>
                            Início: {projeto.dataInicio?.slice(0, 10)}
                          </span>
                          <span>Fim: {projeto.dataFim?.slice(0, 10)}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      case "sobre":
        return <SobreInstituicao />;
      // case "configuracoes":
      //   return <ConfiguracoesAcademicas />;
      default:
        return <UniversityDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={true} />

      <div className="flex">
        {/* Sidebar unificada */}
        <aside className="w-64 bg-white shadow-lg border-r">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-8 h-8 text-[#00008b]" />
              <div>
                <h2 className="text-xl font-bold text-[#00008b]">
                  Portal Acadêmico
                </h2>
                <p className="text-sm text-gray-600">Gestão Universitária</p>
              </div>
            </div>

            <nav className="space-y-2">
              <Button
                variant={activeTab === "dashboard" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "dashboard"
                    ? "bg-[#00008b] text-white"
                    : "hover:bg-blue-50 hover:text-[#00008b]"
                }`}
                onClick={() => setActiveTab("dashboard")}
              >
                <BarChart3 className="w-4 h-4 mr-3" />
                Dashboard Executivo
              </Button>

              <Button
                variant={activeTab === "avaliacoes" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "avaliacoes"
                    ? "bg-[#00008b] text-white"
                    : "hover:bg-blue-50 hover:text-[#00008b]"
                }`}
                onClick={() => setActiveTab("avaliacoes")}
              >
                <Award className="w-4 h-4 mr-3" />
                Avaliações de Portfólio
              </Button>

              <Button
                variant={activeTab === "projetos" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "projetos"
                    ? "bg-[#00008b] text-white"
                    : "hover:bg-blue-50 hover:text-[#00008b]"
                }`}
                onClick={() => setActiveTab("projetos")}
              >
                <BarChart3 className="w-4 h-4 mr-3" />
                Projetos Integrados
              </Button>

              <div className="border-t pt-4 mt-4">
                <p className="text-xs text-gray-500 mb-2 px-3">ADMINISTRAÇÃO</p>

                <Button
                  variant={activeTab === "sobre" ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    activeTab === "sobre"
                      ? "bg-[#00008b] text-white"
                      : "hover:bg-blue-50 hover:text-[#00008b]"
                  }`}
                  onClick={() => setActiveTab("sobre")}
                >
                  <FileText className="w-4 h-4 mr-3" />
                  Sobre a Instituição
                </Button>
              </div>
            </nav>

            {/* Quick Stats */}
            <div className="mt-8 space-y-3">
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-600">Alunos Ativos</p>
                      <p className="text-2xl font-bold text-blue-800">1.247</p>
                    </div>
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-green-600">Taxa de Emprego</p>
                      <p className="text-2xl font-bold text-green-800">87.3%</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-purple-600">Cursos Ativos</p>
                      <p className="text-2xl font-bold text-purple-800">12</p>
                    </div>
                    <BookOpen className="w-8 h-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </aside>

        {/* Conteúdo principal */}
        <main className="flex-1">{getTabContent()}</main>
      </div>
    </div>
  );
}

// Componente adicional para informações da instituição
function SobreInstituicao() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-[#00008b] mb-6">
        Sobre a Instituição
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Missão</h3>
            <p className="text-gray-700 leading-relaxed">
              Formar profissionais de tecnologia altamente qualificados,
              conectando conhecimento teórico com experiência prática para
              atender às demandas do mercado digital.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Visão</h3>
            <p className="text-gray-700 leading-relaxed">
              Ser referência nacional em educação tecnológica, reconhecida pela
              qualidade do ensino e pela empregabilidade de seus graduados.
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Valores</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-medium mb-2">Excelência</h4>
                <p className="text-sm text-gray-600">
                  Compromisso com a qualidade em todos os processos educacionais
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-medium mb-2">Inclusão</h4>
                <p className="text-sm text-gray-600">
                  Educação acessível e oportunidades para todos
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-medium mb-2">Inovação</h4>
                <p className="text-sm text-gray-600">
                  Estímulo à criatividade e ao pensamento crítico
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
