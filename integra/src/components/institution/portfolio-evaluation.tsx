"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Star, Github, Mail, Award, CheckCircle, XCircle } from "lucide-react";

interface Student {
  id: string;
  ranking: string;
  nome: string;
  area: "FRONTEND" | "BACKEND" | "DATABASE";
  idade: number;
  email: string;
  github: string;
  linkedin: string;
  skills: string[];
  projetos: number;
  notaMedia: number;
  cursosCompletos: number;
  status: "PENDENTE" | "APROVADO" | "REPROVADO";
}

interface PortfolioEvaluation {
  technicalSkills: number;
  projects: number;
  courses: number;
  softSkills: number;
  experience: number;
  totalScore: number;
}

const PortfolioEvaluationSystem: React.FC = () => {
  const [students] = useState<Student[]>([
    {
      id: "1",
      ranking: "001",
      nome: "Juliana Camilo de Barros",
      area: "BACKEND",
      idade: 21,
      email: "julianacamilodebarros@gmail.com",
      github: "github.com/julianacamilo",
      linkedin: "linkedin.com/in/juliana-camilo",
      skills: ["Node.js", "TypeScript", "MongoDB", "Docker"],
      projetos: 8,
      notaMedia: 9.2,
      cursosCompletos: 5,
      status: "PENDENTE",
    },
    {
      id: "2",
      ranking: "002",
      nome: "Carlos Eduardo Silva",
      area: "FRONTEND",
      idade: 23,
      email: "carlos.silva@email.com",
      github: "github.com/carlossilva",
      linkedin: "linkedin.com/in/carlos-silva",
      skills: ["React", "Next.js", "TypeScript", "Tailwind"],
      projetos: 12,
      notaMedia: 8.8,
      cursosCompletos: 6,
      status: "PENDENTE",
    },
    {
      id: "3",
      ranking: "003",
      nome: "Ana Paula Santos",
      area: "DATABASE",
      idade: 22,
      email: "ana.santos@email.com",
      github: "github.com/anasantos",
      linkedin: "linkedin.com/in/ana-santos",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
      projetos: 6,
      notaMedia: 8.5,
      cursosCompletos: 4,
      status: "PENDENTE",
    },
  ]);

  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showEvaluation, setShowEvaluation] = useState(false);
  const [evaluation, setEvaluation] = useState<PortfolioEvaluation>({
    technicalSkills: 0,
    projects: 0,
    courses: 0,
    softSkills: 0,
    experience: 0,
    totalScore: 0,
  });

  const calculateAutoScore = (student: Student): PortfolioEvaluation => {
    const techScore = Math.min((student.skills.length / 5) * 100, 100);
    const projectScore = Math.min((student.projetos / 10) * 100, 100);
    const courseScore = Math.min((student.cursosCompletos / 8) * 100, 100);
    const gradeScore = (student.notaMedia / 10) * 100;
    const experienceScore = Math.min((student.projetos / 15) * 100, 100);

    const total =
      techScore * 0.25 +
      projectScore * 0.25 +
      courseScore * 0.2 +
      gradeScore * 0.15 +
      experienceScore * 0.15;

    return {
      technicalSkills: Math.round(techScore),
      projects: Math.round(projectScore),
      courses: Math.round(courseScore),
      softSkills: Math.round(gradeScore),
      experience: Math.round(experienceScore),
      totalScore: Math.round(total),
    };
  };

  const handleEvaluate = (student: Student) => {
    setSelectedStudent(student);
    const autoEval = calculateAutoScore(student);
    setEvaluation(autoEval);
    setShowEvaluation(true);
  };

  const handleApprove = () => {
    // Integrar com API para aprovar aluno
    console.log("Aprovado:", selectedStudent);
    setShowEvaluation(false);
  };

  const handleReject = () => {
    // Integrar com API para reprovar aluno
    console.log("Reprovado:", selectedStudent);
    setShowEvaluation(false);
  };

  const updateEvaluationScore = (
    field: keyof Omit<PortfolioEvaluation, "totalScore">,
    value: number
  ) => {
    const newEval = { ...evaluation, [field]: value };
    const total =
      newEval.technicalSkills * 0.25 +
      newEval.projects * 0.25 +
      newEval.courses * 0.2 +
      newEval.softSkills * 0.15 +
      newEval.experience * 0.15;
    newEval.totalScore = Math.round(total);
    setEvaluation(newEval);
  };

  const getStatusBadge = (status: Student["status"]) => {
    const styles = {
      PENDENTE: "bg-yellow-100 text-yellow-800",
      APROVADO: "bg-green-100 text-green-800",
      REPROVADO: "bg-red-100 text-red-800",
    };
    return <Badge className={styles[status]}>{status}</Badge>;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-[#00008b]">
            Avaliação de Portfólios - Candidatos
          </CardTitle>
          <p className="text-gray-600">
            Avalie o portfólio dos candidatos baseado em habilidades técnicas,
            projetos e experiência
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="pending" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pending">
                Pendentes (
                {students.filter((s) => s.status === "PENDENTE").length})
              </TabsTrigger>
              <TabsTrigger value="approved">
                Aprovados (
                {students.filter((s) => s.status === "APROVADO").length})
              </TabsTrigger>
              <TabsTrigger value="rejected">
                Reprovados (
                {students.filter((s) => s.status === "REPROVADO").length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="mt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ranking</TableHead>
                    <TableHead>Nome</TableHead>
                    <TableHead>Área</TableHead>
                    <TableHead>Projetos</TableHead>
                    <TableHead>Nota Média</TableHead>
                    <TableHead>Cursos</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students
                    .filter((s) => s.status === "PENDENTE")
                    .map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">
                          {student.ranking}
                        </TableCell>
                        <TableCell>{student.nome}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{student.area}</Badge>
                        </TableCell>
                        <TableCell>{student.projetos}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            {student.notaMedia}
                          </div>
                        </TableCell>
                        <TableCell>{student.cursosCompletos}</TableCell>
                        <TableCell>{getStatusBadge(student.status)}</TableCell>
                        <TableCell>
                          <Button
                            onClick={() => handleEvaluate(student)}
                            className="bg-[#00008b] hover:bg-blue-700"
                            size="sm"
                          >
                            Avaliar Portfólio
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="approved">
              <div className="text-center py-8 text-gray-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                <p>Nenhum candidato aprovado ainda</p>
              </div>
            </TabsContent>

            <TabsContent value="rejected">
              <div className="text-center py-8 text-gray-500">
                <XCircle className="w-12 h-12 mx-auto mb-2 text-red-500" />
                <p>Nenhum candidato reprovado</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Dialog de Avaliação */}
      <Dialog open={showEvaluation} onOpenChange={setShowEvaluation}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-[#00008b]">
              Avaliação de Portfólio - {selectedStudent?.nome}
            </DialogTitle>
          </DialogHeader>

          {selectedStudent && (
            <div className="space-y-6">
              {/* Informações do Candidato */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Informações do Candidato
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Área</p>
                      <Badge variant="secondary" className="mt-1">
                        {selectedStudent.area}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Ranking</p>
                      <p className="font-semibold">
                        #{selectedStudent.ranking}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <p className="text-sm">{selectedStudent.email}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">GitHub</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Github className="w-4 h-4 text-gray-500" />
                        <a
                          href={`https://${selectedStudent.github}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:underline"
                        >
                          Ver perfil
                        </a>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-2">
                      Habilidades Técnicas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedStudent.skills.map((skill, idx) => (
                        <Badge key={idx} className="bg-blue-100 text-blue-800">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Critérios de Avaliação */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Critérios de Avaliação
                  </CardTitle>
                  <p className="text-sm text-gray-600">
                    Ajuste as pontuações conforme necessário (0-100)
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Habilidades Técnicas */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium">
                        Habilidades Técnicas (25%)
                      </label>
                      <span
                        className={`font-bold ${getScoreColor(
                          evaluation.technicalSkills
                        )}`}
                      >
                        {evaluation.technicalSkills}/100
                      </span>
                    </div>
                    <Slider
                      value={[evaluation.technicalSkills]}
                      onValueChange={(v) =>
                        updateEvaluationScore("technicalSkills", v[0])
                      }
                      max={100}
                      step={1}
                    />
                  </div>

                  {/* Projetos */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium">
                        Qualidade dos Projetos (25%)
                      </label>
                      <span
                        className={`font-bold ${getScoreColor(
                          evaluation.projects
                        )}`}
                      >
                        {evaluation.projects}/100
                      </span>
                    </div>
                    <Slider
                      value={[evaluation.projects]}
                      onValueChange={(v) =>
                        updateEvaluationScore("projects", v[0])
                      }
                      max={100}
                      step={1}
                    />
                  </div>

                  {/* Cursos */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium">
                        Cursos Completados (20%)
                      </label>
                      <span
                        className={`font-bold ${getScoreColor(
                          evaluation.courses
                        )}`}
                      >
                        {evaluation.courses}/100
                      </span>
                    </div>
                    <Slider
                      value={[evaluation.courses]}
                      onValueChange={(v) =>
                        updateEvaluationScore("courses", v[0])
                      }
                      max={100}
                      step={1}
                    />
                  </div>

                  {/* Soft Skills */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium">
                        Soft Skills (15%)
                      </label>
                      <span
                        className={`font-bold ${getScoreColor(
                          evaluation.softSkills
                        )}`}
                      >
                        {evaluation.softSkills}/100
                      </span>
                    </div>
                    <Slider
                      value={[evaluation.softSkills]}
                      onValueChange={(v) =>
                        updateEvaluationScore("softSkills", v[0])
                      }
                      max={100}
                      step={1}
                    />
                  </div>

                  {/* Experiência */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium">
                        Experiência Prática (15%)
                      </label>
                      <span
                        className={`font-bold ${getScoreColor(
                          evaluation.experience
                        )}`}
                      >
                        {evaluation.experience}/100
                      </span>
                    </div>
                    <Slider
                      value={[evaluation.experience]}
                      onValueChange={(v) =>
                        updateEvaluationScore("experience", v[0])
                      }
                      max={100}
                      step={1}
                    />
                  </div>

                  {/* Pontuação Total */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Award className="w-6 h-6 text-[#00008b]" />
                        <span className="text-lg font-semibold">
                          Pontuação Total
                        </span>
                      </div>
                      <div className="text-right">
                        <p
                          className={`text-3xl font-bold ${getScoreColor(
                            evaluation.totalScore
                          )}`}
                        >
                          {evaluation.totalScore}/100
                        </p>
                        <p className="text-sm text-gray-600">
                          {evaluation.totalScore >= 80
                            ? "Excelente"
                            : evaluation.totalScore >= 60
                            ? "Bom"
                            : "Necessita Melhorias"}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowEvaluation(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={evaluation.totalScore >= 60}
            >
              <XCircle className="w-4 h-4 mr-2" />
              Reprovar
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={handleApprove}
              disabled={evaluation.totalScore < 60}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Aprovar Candidato
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PortfolioEvaluationSystem;
