"use client";

import Header from "@/components/header/header";
import SubHeader from "@/components/header/sub-header";
import InscricaoTecnologia from "@/components/tecnologia/projetos/inscricao-tecnologia";
import SobreTecnologia from "@/components/tecnologia/projetos/sobre-tecnologia";
import { useState } from "react";

export default function Projeto() {
  const [activeTab, setActiveTab] = useState("sobre");
  const links = [
    { href: "/Tecnologia/Curso", label: "Cursos" },
    { href: "/Tecnologia/Ranking", label: "Ranking" },
    { href: "/Tecnologia/Projetos", label: "Projetos" },
    { href: "/Tecnologia/Vagas", label: "Vagas" },
  ];

  const tabs = [
    { key: "sobre", label: "Sobre o Projeto" },
    { key: "inscrição", label: "Inscrição" },
  ];
  return (
    <div>
      <Header links={links} showAvatar={true} />
      <SubHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
      />

      <div className="p-10">
        {activeTab === "sobre" && (
          <SobreTecnologia setActiveTab={setActiveTab} />
        )}
        {activeTab === "inscrição" && (
          <InscricaoTecnologia setActiveTab={setActiveTab} />
        )}
      </div>
    </div>
  );
}
