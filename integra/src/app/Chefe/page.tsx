"use client";

import React, { useState } from "react";
import Painel from "@/components/chefe/painel";
import Relatorio from "@/components/chefe/relatorio";
import Header from "@/components/header/header";

export default function Chefe() {
  const [activeComponent, setActiveComponent] = useState<
    "painel" | "relatorio"
  >("painel");

  return (
    <div>
      <Header showAvatar={true} />
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-1/6 bg-[#00008b] min-h-screen text-white p-6">
          <nav className="space-y-4">
            <p
              onClick={() => setActiveComponent("painel")}
              className={`font-bold text-2xl cursor-pointer p-2 rounded-lg ${
                activeComponent === "painel"
                  ? "bg-white text-[#00008b]"
                  : "hover:bg-white hover:text-[#00008b]"
              }`}
            >
              Painéis
            </p>
            <p
              onClick={() => setActiveComponent("relatorio")}
              className={`font-bold text-2xl cursor-pointer p-2 rounded-lg ${
                activeComponent === "relatorio"
                  ? "bg-white text-[#00008b]"
                  : "hover:bg-white hover:text-[#00008b]"
              }`}
            >
              Relatórios
            </p>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="w-full">
          {activeComponent === "painel" && <Painel />}
          {activeComponent === "relatorio" && <Relatorio />}
        </main>
      </div>
    </div>
  );
}
