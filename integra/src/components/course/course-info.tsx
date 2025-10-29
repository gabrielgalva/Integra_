"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Download,
  FileText,
  MessageSquare,
  Star,
  Users,
  Clock,
  Award,
} from "lucide-react";

interface CourseResource {
  id: string;
  title: string;
  type: "pdf" | "code" | "document";
  size: string;
  downloadUrl: string;
}

interface CourseInfoProps {
  instructor: string;
  rating: number;
  studentsCount: number;
  totalDuration: string;
  level: "Iniciante" | "Intermediário" | "Avançado";
  description: string;
  resources: CourseResource[];
  learningGoals: string[];
}

const CourseInfo: React.FC<CourseInfoProps> = ({
  instructor,
  rating,
  studentsCount,
  totalDuration,
  level,
  description,
  resources,
  learningGoals,
}) => {
  const getResourceIcon = (type: CourseResource["type"]) => {
    switch (type) {
      case "pdf":
        return <FileText className="w-4 h-4" />;
      case "code":
        return <BookOpen className="w-4 h-4" />;
      case "document":
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[#00008b]">Informações do Curso</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="about" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="about">Sobre</TabsTrigger>
            <TabsTrigger value="resources">Recursos</TabsTrigger>
            <TabsTrigger value="discussion">Discussão</TabsTrigger>
          </TabsList>

          {/* Sobre o Curso */}
          <TabsContent value="about" className="space-y-4">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <div>
                  <p className="text-sm font-medium">{rating.toFixed(1)}</p>
                  <p className="text-xs text-gray-500">Avaliação</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#00008b]" />
                <div>
                  <p className="text-sm font-medium">{studentsCount}</p>
                  <p className="text-xs text-gray-500">Alunos</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#00008b]" />
                <div>
                  <p className="text-sm font-medium">{totalDuration}</p>
                  <p className="text-xs text-gray-500">Duração total</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#00008b]" />
                <div>
                  <p className="text-sm font-medium">{level}</p>
                  <p className="text-xs text-gray-500">Nível</p>
                </div>
              </div>
            </div>

            {/* Instrutor */}
            <div className="border-t pt-4">
              <h4 className="font-semibold text-sm mb-2">Instrutor</h4>
              <p className="text-sm text-gray-700">{instructor}</p>
            </div>

            {/* Descrição */}
            <div className="border-t pt-4">
              <h4 className="font-semibold text-sm mb-2">Descrição</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                {description}
              </p>
            </div>

            {/* O que você vai aprender */}
            <div className="border-t pt-4">
              <h4 className="font-semibold text-sm mb-3">
                O que você vai aprender
              </h4>
              <ul className="space-y-2">
                {learningGoals.map((goal, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-[#00008b] rounded-full mt-1.5 flex-shrink-0" />
                    <span className="text-gray-700">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>

          {/* Recursos */}
          <TabsContent value="resources" className="space-y-3">
            <div className="text-sm text-gray-600 mb-4">
              Materiais complementares e recursos para download
            </div>
            {resources.length > 0 ? (
              resources.map((resource) => (
                <div
                  key={resource.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded">
                      {getResourceIcon(resource.type)}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{resource.title}</p>
                      <p className="text-xs text-gray-500">{resource.size}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Nenhum recurso disponível ainda</p>
              </div>
            )}
          </TabsContent>

          {/* Discussão */}
          <TabsContent value="discussion" className="space-y-4">
            <div className="text-center py-8 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm mb-4">Área de discussão em breve</p>
              <Button className="bg-[#00008b] hover:bg-blue-700">
                Fazer uma pergunta
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default CourseInfo;
