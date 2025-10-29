"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/header/header";
import PortfolioEvaluationSystem from "@/components/institution/portfolio-evaluation";
import UniversityDashboard from "@/components/university/university-dashboard";

export default function Instituicao() {
  const [activeComponent, setActiveComponent] = useState<
    "avaliacao" | "dashboard"
  >("avaliacao");

  return (
    <div className="min-h-screen flex flex-col">
      <Header showAvatar={true} />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-[#00008b] text-white p-6 space-y-4">
          <h2 className="text-2xl font-bold mb-6">Painel Administrativo</h2>
          <Button
            variant={activeComponent === "avaliacao" ? "secondary" : "ghost"}
            className={`w-full justify-start text-lg ${
              activeComponent === "avaliacao"
                ? "bg-blue-900 text-white"
                : "hover:bg-blue-900 hover:text-white"
            }`}
            onClick={() => setActiveComponent("avaliacao")}
          >
            Avaliação de Portfólios
          </Button>
          <Button
            variant={activeComponent === "dashboard" ? "secondary" : "ghost"}
            className={`w-full justify-start text-lg ${
              activeComponent === "dashboard"
                ? "bg-blue-900 text-white"
                : "hover:bg-blue-900 hover:text-white"
            }`}
            onClick={() => setActiveComponent("dashboard")}
          >
            Dashboard Estatísticas
          </Button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-gray-50">
          {activeComponent === "avaliacao" && <PortfolioEvaluationSystem />}
          {activeComponent === "dashboard" && <UniversityDashboard />}
        </main>
      </div>
    </div>
  );
}
