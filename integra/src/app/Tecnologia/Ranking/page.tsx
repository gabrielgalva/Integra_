"use client";

import Header from "@/components/header/header";
import RankingTable from "@/components/tecnologia/ranking/ranking-table";
import RankingTecnologia from "@/components/tecnologia/ranking/ranking-tecnologia";
import { useState } from "react";

export default function Rankings() {
  const [showTable, setShowTable] = useState(false);
  const links = [
    { href: "/Tecnologia/Curso", label: "Cursos" },
    { href: "/Tecnologia/Ranking", label: "Ranking" },
    { href: "/Tecnologia/Projetos", label: "Projetos" },
    { href: "/Tecnologia/Vagas", label: "Vagas" },
  ];
  return (
    <div>
      <Header links={links} showAvatar={true} />
      <div className="flex flex-col items-center justify-center h-screen">
        {showTable ? (
          <RankingTable onBackClick={() => setShowTable(false)} />
        ) : (
          <RankingTecnologia onButtonClick={() => setShowTable(true)} />
        )}
      </div>
    </div>
  );
}
