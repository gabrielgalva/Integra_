"use client";

import React, { useState } from "react";
import Header from "@/components/header/header";
import Ranking from "@/components/frontend/ranking/ranking";
import RankingTable from "@/components/frontend/ranking/ranking-table";

export default function RankingPage() {
  const [showTable, setShowTable] = useState(false);

  const links = [
    { href: "/Frontend/Curso", label: "Cursos" },
    { href: "/Frontend/Ranking", label: "Ranking" },
    { href: "/Frontend/Projetos", label: "Projetos" },
    { href: "/Frontend/Vagas", label: "Vagas" },
  ];

  return (
    <div>
      <Header links={links} showAvatar={true} />
      <div className="flex flex-col items-center justify-center h-screen">
        {showTable ? (
          <RankingTable onBackClick={() => setShowTable(false)} />
        ) : (
          <Ranking onButtonClick={() => setShowTable(true)} />
        )}
      </div>
    </div>
  );
}
