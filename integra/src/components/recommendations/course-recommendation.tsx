"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Star, TrendingUp, Target } from "lucide-react";
import Link from "next/link";

interface Course {
  id: string;
  title: string;
  area: "Frontend" | "Backend" | "Database";
  level: "Iniciante" | "Intermediário" | "Avançado";
  duration: string;
  description: string;
  skills: string[];
  matchPercentage: number;
  path: string;
}

interface JobMatch {
  company: string;
  position: string;
  requiredSkills: string[];
  matchPercentage: number;
}

interface CourseRecommendationProps {
  studentArea?: string;
  studentSkills?: string[];
  studentLevel?: string;
}

const CourseRecommendation: React.FC<CourseRecommendationProps> = ({
  studentArea = "Frontend",
  studentSkills = [],
  studentLevel = "Iniciante",
}) => {
  const [recommendations, setRecommendations] = useState<Course[]>([]);
  const [jobMatches, setJobMatches] = useState<JobMatch[]>([]);

  const availableCourses = React.useMemo(
    () => [
      {
        id: "1",
        title: "React Avançado com TypeScript",
        area: "Frontend",
        level: "Avançado",
        duration: "40h",
        description: "Domine React com TypeScript e padrões avançados",
        skills: ["React", "TypeScript", "Hooks", "Context API"],
        matchPercentage: 95,
        path: "/Frontend/Curso",
      },
      {
        id: "2",
        title: "APIs REST com Node.js",
        area: "Backend",
        level: "Intermediário",
        duration: "35h",
        description: "Construa APIs robustas e escaláveis",
        skills: ["Node.js", "Express", "MongoDB", "JWT"],
        matchPercentage: 88,
        path: "/Backend/Curso",
      },
      {
        id: "3",
        title: "Banco de Dados NoSQL",
        area: "Database",
        level: "Intermediário",
        duration: "30h",
        description: "MongoDB, Redis e estratégias NoSQL",
        skills: ["MongoDB", "Redis", "Aggregation", "Indexing"],
        matchPercentage: 82,
        path: "/Database/Curso",
      },
      {
        id: "4",
        title: "Next.js Full-Stack",
        area: "Frontend",
        level: "Avançado",
        duration: "45h",
        description: "Aplicações full-stack com Next.js 14",
        skills: ["Next.js", "React", "Prisma", "Tailwind"],
        matchPercentage: 91,
        path: "/Frontend/Curso",
      },
    ],
    []
  );

  useEffect(() => {
    const mockJobMatches: JobMatch[] = [
      {
        company: "TechCorp",
        position: "Desenvolvedor React Jr",
        requiredSkills: ["React", "JavaScript", "CSS"],
        matchPercentage: 85,
      },
      {
        company: "InnovaSoft",
        position: "Full Stack Developer",
        requiredSkills: ["React", "Node.js", "MongoDB"],
        matchPercentage: 78,
      },
    ];
    // Simular algoritmo de recomendação
    const getRecommendations = () => {
      const scoredCourses = availableCourses.map((course) => {
        let score = 0;

        // Priorizar área do estudante
        if (course.area === studentArea) score += 30;

        // Verificar skills match
        const skillsMatch = course.skills.filter((skill) =>
          studentSkills.includes(skill)
        ).length;
        score += (skillsMatch / course.skills.length) * 40;

        // Considerar nível apropriado
        if (course.level === studentLevel) score += 20;
        else if (
          studentLevel === "Iniciante" &&
          course.level === "Intermediário"
        )
          score += 10;
        else if (
          studentLevel === "Intermediário" &&
          course.level === "Avançado"
        )
          score += 15;

        // Adicionar variação baseada em vagas disponíveis
        score += Math.random() * 10;

        return { ...course, area: course.area as "Frontend" | "Backend" | "Database", level: course.level as "Iniciante" | "Avançado" | "Intermediário", matchPercentage: Math.min(Math.round(score), 100) };
      });

      // Ordenar por pontuação e retornar top 3
      return scoredCourses
        .sort((a, b) => b.matchPercentage - a.matchPercentage)
        .slice(0, 3);
    };

    setRecommendations(getRecommendations());
    setJobMatches(mockJobMatches);
  }, [studentArea, studentSkills, studentLevel, availableCourses]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-[#00008b] mb-2">
          Cursos Recomendados para Você
        </h2>
        <p className="text-gray-600">
          Baseado no seu perfil e nas vagas mais compatíveis do mercado
        </p>
      </div>

      {/* Recomendações de Cursos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((course) => (
          <Card
            key={course.id}
            className="hover:shadow-lg transition-shadow border-l-4 border-l-[#00008b]"
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#00008b]" />
                  <span className="text-sm font-medium text-gray-600">
                    {course.area}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-bold text-[#00008b]">
                    {course.matchPercentage}%
                  </span>
                </div>
              </div>
              <CardTitle className="text-lg text-[#00008b]">
                {course.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600 text-sm">{course.description}</p>

              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>📚 {course.level}</span>
                <span>⏱️ {course.duration}</span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">
                  Habilidades que você desenvolverá:
                </p>
                <div className="flex flex-wrap gap-1">
                  {course.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <Link href={course.path}>
                <Button className="w-full bg-[#00008b] hover:bg-blue-900">
                  Começar Curso
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Vagas Compatíveis */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#00008b]">
            <Target className="w-5 h-5" />
            Vagas Compatíveis com Seu Perfil
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {jobMatches.map((job, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 hover:bg-gray-50"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {job.position}
                    </h4>
                    <p className="text-gray-600">{job.company}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {job.requiredSkills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-green-100 text-green-800 rounded-md text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="font-bold text-green-600">
                      {job.matchPercentage}% match
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dica Personalizada */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-[#00008b] rounded-full flex items-center justify-center">
              <span className="text-white text-sm">💡</span>
            </div>
            <div>
              <h4 className="font-semibold text-[#00008b] mb-2">
                Dica Personalizada
              </h4>
              <p className="text-gray-700 text-sm">
                Baseado na sua área de interesse ({studentArea}), recomendamos
                focar nos cursos de nível{" "}
                {studentLevel === "Iniciante" ? "Intermediário" : "Avançado"}
                para acelerar sua evolução profissional. Complete pelo menos 2
                cursos recomendados para aumentar suas chances nas vagas em
                destaque.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CourseRecommendation;
