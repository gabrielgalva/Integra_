"use client";
import Inscricao from "@/components/database/projetos/inscricao";
import Sobre from "@/components/database/projetos/sobre";
import Header from "@/components/header/header";
import SubHeader from "@/components/header/sub-header";
import { useState } from "react";

export default function Projeto() {
  const [activeTab, setActiveTab] = useState("sobre");
  const links = [
    { href: "/Database/Curso", label: "Cursos" },
    { href: "/Database/Ranking", label: "Ranking" },
    { href: "/Database/Projetos", label: "Projetos" },
    { href: "/Database/Vagas", label: "Vagas" },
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
            redirectPath={"/Database/Nextgen"}
            setActiveTab={setActiveTab}
          />
        )}
      </div>
    </div>
  );
}
