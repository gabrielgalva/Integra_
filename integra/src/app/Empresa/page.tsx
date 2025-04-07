"use client";

import HeaderEmpresa from "@/components/aluno/header";
import SobreProjeto from "@/components/empresa/about-project";
import Subscription from "@/components/empresa/subscription";
import SubHeader from "@/components/header/sub-header";
import { useState } from "react";

export default function Aluno() {
  const [activeTab, setActiveTab] = useState("sobre");

  const tabs = [
    { key: "sobre", label: "Sobre o Projeto" },
    { key: "inscrição", label: "Inscrição" },
  ];
  return (
    <div>
      <HeaderEmpresa />
      <SubHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
      />

      <div className="p-10">
        {activeTab === "sobre" && <SobreProjeto setActiveTab={setActiveTab} />}
        {activeTab === "inscrição" && <Subscription />}
      </div>
    </div>
  );
}
