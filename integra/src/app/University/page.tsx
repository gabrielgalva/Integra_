"use client";

import React, { useState } from "react";
import Header from "@/components/header/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import UniversityDashboard from "@/components/university/university-dashboard";
import PortfolioEvaluation from "@/components/institution/portfolio-evaluation";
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
    "dashboard" | "avaliacoes" | "sobre" | "configuracoes"
  >("dashboard");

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
      case "sobre":
        return <SobreInstituicao />;
      case "configuracoes":
        return <ConfiguracoesAcademicas />;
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
                  Constante evolução e adaptação às novas tecnologias
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Componente para configurações acadêmicas
function ConfiguracoesAcademicas() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-[#00008b] mb-6">
        Configurações Acadêmicas
      </h1>

      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Configurações Gerais</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Período de matrícula ativo</span>
                <Button variant="outline" size="sm">
                  Configurar
                </Button>
              </div>
              <div className="flex justify-between items-center">
                <span>Limite de alunos por turma</span>
                <Button variant="outline" size="sm">
                  Editar
                </Button>
              </div>
              <div className="flex justify-between items-center">
                <span>Critérios de avaliação</span>
                <Button variant="outline" size="sm">
                  Definir
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Gestão de Cursos</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Adicionar nova especialização</span>
                <Button size="sm">Adicionar</Button>
              </div>
              <div className="flex justify-between items-center">
                <span>Configurar prerequisitos</span>
                <Button variant="outline" size="sm">
                  Configurar
                </Button>
              </div>
              <div className="flex justify-between items-center">
                <span>Definir certificações</span>
                <Button variant="outline" size="sm">
                  Gerenciar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
