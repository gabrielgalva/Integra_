"use client";

import React, { useState } from "react";
import Header from "@/components/header/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import JobManagementSystem from "@/components/company/job-management";
import CompanyPage from "@/components/company/company";

import { Building, Users, Briefcase, BarChart3 } from "lucide-react";

export default function EmpresaUnificada() {
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "vagas" | "sobre" | "inscrever"
  >("dashboard");

  const links = [
    { href: "/Company", label: "Portal" },
    { href: "/Tecnologia/Vagas", label: "Vagas de Tecnologia" },
    { href: "/Login", label: "Sair" },
  ];

  const getTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <CompanyPage />;
      case "vagas":
        return (
          <div className="p-6">
            <JobManagementSystem />
          </div>
        );
    }
  };

  const isLoggedIn = true; // Simular verificação de login

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={isLoggedIn} />

      <div className="flex">
        {/* Sidebar unificada */}
        <aside className="w-64 bg-white shadow-lg border-r">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <Building className="w-8 h-8 text-[#00008b]" />
              <div>
                <h2 className="text-xl font-bold text-[#00008b]">
                  Portal Empresa
                </h2>
                <p className="text-sm text-gray-600">Gestão de Talentos</p>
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
                Dashboard de Talentos
              </Button>

              <Button
                variant={activeTab === "vagas" ? "default" : "ghost"}
                className={`w-full justify-start ${
                  activeTab === "vagas"
                    ? "bg-[#00008b] text-white"
                    : "hover:bg-blue-50 hover:text-[#00008b]"
                }`}
                onClick={() => setActiveTab("vagas")}
              >
                <Briefcase className="w-4 h-4 mr-3" />
                Gerenciar Vagas
              </Button>

              <div className="border-t pt-4 mt-4">
                <p className="text-xs text-gray-500 mb-2 px-3">INFORMAÇÕES</p>
              </div>
            </nav>

            {/* Stats rápidas */}
            <div className="mt-8 space-y-3">
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-600">Candidatos Ativos</p>
                      <p className="text-2xl font-bold text-blue-800">127</p>
                    </div>
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-green-600">Vagas Ativas</p>
                      <p className="text-2xl font-bold text-green-800">12</p>
                    </div>
                    <Briefcase className="w-8 h-8 text-green-600" />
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
