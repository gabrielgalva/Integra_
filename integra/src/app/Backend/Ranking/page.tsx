"use client";
import Ranking from "@/components/backend/ranking/ranking";
import RankingTable from "@/components/backend/ranking/ranking-table";
import Header from "@/components/header/header";
import { useState } from "react";

export default function Vagas() {
  const [showTable, setShowTable] = useState(false);
  const links = [
    { href: "/Backend/Curso", label: "Cursos" },
    { href: "/Backend/Ranking", label: "Ranking" },
    { href: "/Backend/Projetos", label: "Projetos" },
    { href: "/Backend/Vagas", label: "Vagas" },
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
