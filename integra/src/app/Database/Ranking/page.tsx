"use client";
import Ranking from "@/components/database/ranking/ranking";
import RankingTable from "@/components/database/ranking/ranking-table";
import Header from "@/components/header/header";
import { useState } from "react";

export default function Rankings() {
  const [showTable, setShowTable] = useState(false);
  const links = [
    { href: "/Database/Curso", label: "Cursos" },
    { href: "/Database/Ranking", label: "Ranking" },
    { href: "/Database/Projetos", label: "Projetos" },
    { href: "/Database/Vagas", label: "Vagas" },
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
