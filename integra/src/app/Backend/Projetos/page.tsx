"use client";

import Inscricao from "@/components/backend/projetos/inscricao";
import Sobre from "@/components/backend/projetos/sobre";
import Header from "@/components/header/header";
import SubHeader from "@/components/header/sub-header";
import { useState } from "react";

export default function Projeto() {
  const [activeTab, setActiveTab] = useState("sobre");

  const links = [
    { href: "/Backend/Curso", label: "Cursos" },
    { href: "/Backend/Ranking", label: "Ranking" },
    { href: "/Backend/Projetos", label: "Projetos" },
    { href: "/Backend/Vagas", label: "Vagas" },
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
        {activeTab === "sobre" && <Sobre setActiveTab={setActiveTab} />}
        {activeTab === "inscrição" && (
          <Inscricao
            redirectPath={"/Backend/Nextgen"}
            setActiveTab={setActiveTab}
          />
        )}
      </div>
    </div>
  );
}
