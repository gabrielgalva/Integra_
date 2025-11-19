"use client";
import Header from "@/components/header/header";
import CursoTecnologia from "@/components/tecnologia/curso/curso-tecnologia";
import { useEffect, useState } from "react";

export default function CursoTech() {
  const links = [
    { href: "/Tecnologia/Curso", label: "Cursos" },
    { href: "/Tecnologia/Ranking", label: "Ranking" },
    { href: "/Tecnologia/Projetos", label: "Projetos" },
    { href: "/Tecnologia/Vagas", label: "Vagas" },
  ];
  const [alunoId, setAlunoId] = useState<number | null>(null);
  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (id) setAlunoId(parseInt(id));
  }, []);
  return (
    <div>
      <Header links={links} showAvatar={true} />
      <div className="flex flex-col items-center justify-center h-screen">
        {alunoId && <CursoTecnologia alunoId={alunoId} />}
      </div>
    </div>
  );
}
