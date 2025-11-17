"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, FileText, Code, File } from "lucide-react";

interface CourseResource {
  id: string;
  title: string;
  type: "pdf" | "code" | "document";
  size: string;
  downloadUrl: string;
}

interface Course {
  title: string;
  level: "Iniciante" | "Intermediário" | "Avançado";
  description: string;
  resources: CourseResource[];
  learningGoals: string[];
}

interface CourseInfoProps {
  course: Course;
}

const CourseInfo: React.FC<CourseInfoProps> = ({ course }) => {
  const getResourceIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="w-4 h-4" />;
      case "code":
        return <Code className="w-4 h-4" />;
      case "document":
        return <File className="w-4 h-4" />;
      default:
        return <File className="w-4 h-4" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Iniciante":
        return "bg-green-100 text-green-800";
      case "Intermediário":
        return "bg-yellow-100 text-yellow-800";
      case "Avançado":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Informações do Curso */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl text-[#00008b]">
              {course.title}
            </CardTitle>
            <Badge className={getLevelColor(course.level)}>
              {course.level}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700 leading-relaxed">{course.description}</p>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">
              O que você vai aprender:
            </h4>
            <ul className="space-y-2">
              {course.learningGoals.map((goal, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="text-gray-700">{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Recursos do Curso */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl text-[#00008b]">
            Recursos do Curso
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {course.resources.map((resource) => (
              <div
                key={resource.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="text-blue-600">
                    {getResourceIcon(resource.type)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {resource.title}
                    </p>
                    <p className="text-sm text-gray-600">{resource.size}</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(resource.downloadUrl, "_blank")}
                  className="hover:bg-blue-50"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            ))}
          </div>

          {course.resources.length === 0 && (
            <div className="text-center py-8">
              <div className="text-gray-400 mb-2">
                <File className="w-12 h-12 mx-auto" />
              </div>
              <p className="text-gray-600">Nenhum recurso disponível ainda.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CourseInfo;
