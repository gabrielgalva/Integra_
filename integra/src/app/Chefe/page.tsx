"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/header/header";
import Painel from "@/components/chefe/painel";
import Relatorio from "@/components/chefe/relatorio";

export default function Chefe() {
  const [activeComponent, setActiveComponent] = useState<
    "painel" | "relatorio"
  >("painel");

  return (
    <div className="min-h-screen flex flex-col">
      <Header showAvatar={true} />

      <div className="flex flex-1">
        <aside className="w-64 bg-[#00008b] text-white p-6 space-y-4">
          <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
          <Button
            variant={activeComponent === "painel" ? "secondary" : "ghost"}
            className={`w-full justify-start text-lg ${
              activeComponent === "painel"
                ? "bg-blue-900 text-white"
                : "hover:bg-blue-900 hover:text-white"
            }`}
            onClick={() => setActiveComponent("painel")}
          >
            Painéis
          </Button>
          <Button
            variant={activeComponent === "relatorio" ? "secondary" : "ghost"}
            className={`w-full justify-start text-lg ${
              activeComponent === "relatorio"
                ? "bg-blue-900 text-white"
                : "hover:bg-blue-900 hover:text-white"
            }`}
            onClick={() => setActiveComponent("relatorio")}
          >
            Relatórios
          </Button>
        </aside>

        <main className="flex-1 bg-gray-50 p-8">
          {activeComponent === "painel" && <Painel />}
          {activeComponent === "relatorio" && <Relatorio />}
        </main>
      </div>
    </div>
  );
}
