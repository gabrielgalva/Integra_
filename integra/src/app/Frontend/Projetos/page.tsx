"use client";
import Inscricao from "@/components/frontend/projetos/inscricao";
import Sobre from "@/components/frontend/projetos/sobre";
import Header from "@/components/header/header";
import SubHeader from "@/components/header/sub-header";
import { useState } from "react";

export default function Projeto() {
  const [activeTab, setActiveTab] = useState("sobre");
  const links = [
    { href: "/Frontend/Curso", label: "Cursos" },
    { href: "/Frontend/Ranking", label: "Ranking" },
    { href: "/Frontend/Projetos", label: "Projetos" },
    { href: "/Frontend/Vagas", label: "Vagas" },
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
            redirectPath={"/Frontend/Nextgen"}
            setActiveTab={setActiveTab}
          />
        )}
      </div>
    </div>
  );
}
