"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Frontend from "@/assets/Frontend.png";
import Backend from "@/assets/Backend.png";
import Database from "@/assets/DB.png";
import { getCursos } from "@/services/cursos";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen } from "lucide-react";

const especializacoes = [
  {
    area: "Frontend",
    path: "/Tecnologia/Aulas?area=Frontend",
    image: Frontend,
    title: "Frontend",
    description: "React, Next.js, TypeScript",
  },
  {
    area: "Backend",
    path: "/Tecnologia/Aulas?area=Backend",
    image: Backend,
    title: "Backend",
    description: "Node.js, APIs, Arquitetura",
  },
  {
    area: "Database",
    path: "/Tecnologia/Aulas?area=Database",
    image: Database,
    title: "Banco de Dados",
    description: "SQL, NoSQL, Otimização",
  },
];

interface CursoTecnologiaProps {
  alunoId?: number;
}

const CursoTecnologia = ({}: CursoTecnologiaProps) => {
  const [cursosCount, setCursosCount] = useState<Record<string, number>>({
    Frontend: 0,
    Backend: 0,
    Database: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarCursos() {
      setLoading(true);
      for (const esp of especializacoes) {
        const cursos = await getCursos(esp.area);
        setCursosCount((prev) => ({
          ...prev,
          [esp.area]: cursos.length,
        }));
      }
      setLoading(false);
    }
    carregarCursos();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 p-12">
      {especializacoes.map((area, index) => (
        <Link key={index} href={area.path}>
          <Card className="bg-white rounded-xl shadow-lg cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-[#00008b]">
            <CardContent className="p-6 text-center">
              <div className="relative mb-4">
                <Image
                  src={area.image}
                  alt={area.title}
                  width={200}
                  height={200}
                  className="rounded-md object-cover mx-auto"
                />
                {!loading && cursosCount[area.area] > 0 && (
                  <Badge className="absolute top-2 right-2 bg-[#00008b]">
                    {cursosCount[area.area]} cursos
                  </Badge>
                )}
              </div>
              <h3 className="text-xl font-bold text-[#00008b] mb-2">
                {area.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">{area.description}</p>
              {!loading && cursosCount[area.area] > 0 && (
                <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    Cursos disponíveis
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export default CursoTecnologia;
