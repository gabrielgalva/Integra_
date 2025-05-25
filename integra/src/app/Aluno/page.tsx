"use client";
import SobreProjeto from "@/components/aluno/about-project";
import AreasEstudo from "@/components/aluno/areas-of-study";
import HeaderAluno from "@/components/aluno/header";
import SubHeader from "@/components/header/sub-header";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function AlunoContent() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get("tab") || "sobre";
  const [activeTab, setActiveTab] = useState(defaultTab);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const tabs = [
    { key: "sobre", label: "Sobre o Projeto" },
    { key: "areas", label: "Áreas de Estudo" },
  ];

  return (
    <div>
      <HeaderAluno />
      <SubHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
      />

      <div className="p-10">
        {activeTab === "sobre" && <SobreProjeto setActiveTab={setActiveTab} />}
        {activeTab === "areas" && <AreasEstudo />}
      </div>
    </div>
  );
}

export default function Aluno() {
  return (
    <Suspense>
      <AlunoContent />
    </Suspense>
  );
}
