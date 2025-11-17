"use client";

import React, { useState } from "react";
import Header from "@/components/header/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  MapPin,
  Briefcase,
  Clock,
  Building,
  Send,
  CheckCircle,
  Filter,
} from "lucide-react";

interface Job {
  id: string;
  title: string;
  company: string;
  area: "Frontend" | "Backend" | "Database" | "Fullstack";
  level: "Júnior" | "Pleno" | "Sênior";
  location: string;
  contractType: "CLT" | "PJ" | "Freelance";
  salary: { min: number; max: number };
  description: string;
  requirements: string[];
  benefits: string[];
  remote: boolean;
  hybrid: boolean;
  matchPercentage: number;
  postedDate: Date;
}

export default function VagasTecnologia() {
  const links = [
    { href: "/Tecnologia/Curso", label: "Cursos" },
    { href: "/Tecnologia/Ranking", label: "Ranking" },
    { href: "/Tecnologia/Projetos", label: "Projetos" },
    { href: "/Tecnologia/Vagas", label: "Vagas" },
  ];

  const [jobs] = useState<Job[]>([
    {
      id: "1",
      title: "Desenvolvedor Fullstack Pleno",
      company: "TechCorp",
      area: "Fullstack",
      level: "Pleno",
      location: "São Paulo, SP",
      contractType: "CLT",
      salary: { min: 8000, max: 12000 },
      description:
        "Desenvolvedor fullstack para atuar com React, Node.js e PostgreSQL em projetos inovadores.",
      requirements: ["React", "Node.js", "PostgreSQL", "TypeScript", "Git"],
      benefits: [
        "Vale alimentação",
        "Plano de saúde",
        "Home office",
        "Gympass",
      ],
      remote: true,
      hybrid: true,
      matchPercentage: 95,
      postedDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    },
    {
      id: "2",
      title: "Frontend Developer React",
      company: "InnovaSoft",
      area: "Frontend",
      level: "Júnior",
      location: "Rio de Janeiro, RJ",
      contractType: "CLT",
      salary: { min: 4500, max: 6500 },
      description:
        "Oportunidade para desenvolvedor React júnior em empresa de tecnologia em crescimento.",
      requirements: ["React", "JavaScript", "HTML/CSS", "Git"],
      benefits: [
        "Vale refeição",
        "Convênio médico",
        "Flexibilidade de horário",
      ],
      remote: false,
      hybrid: true,
      matchPercentage: 88,
      postedDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    },
    {
      id: "3",
      title: "DBA Senior PostgreSQL",
      company: "DataSolutions",
      area: "Database",
      level: "Sênior",
      location: "Belo Horizonte, MG",
      contractType: "CLT",
      salary: { min: 12000, max: 16000 },
      description:
        "DBA sênior para gerenciar e otimizar bancos de dados PostgreSQL de grande escala.",
      requirements: [
        "PostgreSQL",
        "SQL Avançado",
        "Performance Tuning",
        "Backup/Recovery",
      ],
      benefits: [
        "Salário competitivo",
        "Bônus anual",
        "Plano de saúde premium",
      ],
      remote: true,
      hybrid: false,
      matchPercentage: 92,
      postedDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
    },
    {
      id: "4",
      title: "Backend Developer Node.js",
      company: "StartupTech",
      area: "Backend",
      level: "Pleno",
      location: "Remoto",
      contractType: "PJ",
      salary: { min: 7000, max: 10000 },
      description:
        "Desenvolvedor backend para APIs RESTful e microserviços com Node.js.",
      requirements: ["Node.js", "Express", "MongoDB", "Docker", "AWS"],
      benefits: ["100% remoto", "Horário flexível", "Equipamento fornecido"],
      remote: true,
      hybrid: false,
      matchPercentage: 85,
      postedDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
    },
  ]);

  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplicationDialog, setShowApplicationDialog] = useState(false);
  const [applicationData, setApplicationData] = useState({
    portfolioUrl: "",
    githubUrl: "",
    message: "",
  });
  const [applied, setApplied] = useState(false);
  const [filterArea, setFilterArea] = useState<string>("Todas");
  const [filterLevel, setFilterLevel] = useState<string>("Todos");

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setShowApplicationDialog(true);
    setApplied(false);
  };

  const submitApplication = () => {
    console.log("Candidatura enviada:", {
      job: selectedJob,
      ...applicationData,
    });
    setApplied(true);
  };

  const formatSalary = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const filteredJobs = jobs.filter((job) => {
    const areaMatch = filterArea === "Todas" || job.area === filterArea;
    const levelMatch = filterLevel === "Todos" || job.level === filterLevel;
    return areaMatch && levelMatch;
  });

  const getAreaColor = (area: string) => {
    switch (area) {
      case "Frontend":
        return "bg-blue-100 text-blue-800";
      case "Backend":
        return "bg-green-100 text-green-800";
      case "Database":
        return "bg-purple-100 text-purple-800";
      case "Fullstack":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={true} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#00008b] mb-2">
            Vagas de Tecnologia
          </h1>
          <p className="text-gray-600">
            Encontre oportunidades nas áreas de Frontend, Backend e Database
          </p>
        </div>

        {/* Filtros */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Filtros</h3>
          </div>
          <div className="flex gap-4 flex-wrap">
            <div className="min-w-[200px]">
              <label className="block text-sm font-medium mb-1">Área</label>
              <Select value={filterArea} onValueChange={setFilterArea}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a área" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todas">Todas as áreas</SelectItem>
                  <SelectItem value="Frontend">Frontend</SelectItem>
                  <SelectItem value="Backend">Backend</SelectItem>
                  <SelectItem value="Database">Database</SelectItem>
                  <SelectItem value="Fullstack">Fullstack</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-[200px]">
              <label className="block text-sm font-medium mb-1">Nível</label>
              <Select value={filterLevel} onValueChange={setFilterLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o nível" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todos">Todos os níveis</SelectItem>
                  <SelectItem value="Júnior">Júnior</SelectItem>
                  <SelectItem value="Pleno">Pleno</SelectItem>
                  <SelectItem value="Sênior">Sênior</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Lista de Vagas */}
        <div className="grid gap-6">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <Building className="w-4 h-4" />
                        {job.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {job.contractType}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-[#00008b] mb-1">
                      {formatSalary(job.salary.min)} -{" "}
                      {formatSalary(job.salary.max)}
                    </div>
                    <div className="text-sm text-gray-500">
                      Match: {job.matchPercentage}%
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{job.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className={getAreaColor(job.area)}>{job.area}</Badge>
                  <Badge variant="outline">{job.level}</Badge>
                  {job.remote && <Badge variant="outline">Remoto</Badge>}
                  {job.hybrid && <Badge variant="outline">Híbrido</Badge>}
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-500 flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Publicado há{" "}
                    {Math.ceil(
                      (Date.now() - job.postedDate.getTime()) /
                        (1000 * 60 * 60 * 24)
                    )}{" "}
                    dias
                  </div>
                  <Button
                    onClick={() => handleApply(job)}
                    className="bg-[#00008b] text-white hover:bg-blue-800"
                  >
                    Candidatar-se
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">
              Nenhuma vaga encontrada com os filtros selecionados.
            </p>
          </div>
        )}

        {/* Dialog de Candidatura */}
        <Dialog
          open={showApplicationDialog}
          onOpenChange={setShowApplicationDialog}
        >
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {applied
                  ? "Candidatura Enviada!"
                  : `Candidatar-se para ${selectedJob?.title}`}
              </DialogTitle>
            </DialogHeader>

            {applied ? (
              <div className="text-center py-6">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Candidatura enviada com sucesso!
                </h3>
                <p className="text-gray-600">
                  Sua candidatura foi enviada para {selectedJob?.company}. Você
                  receberá um retorno em breve.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    URL do Portfolio
                  </label>
                  <Input
                    placeholder="https://meuportfolio.com"
                    value={applicationData.portfolioUrl}
                    onChange={(e) =>
                      setApplicationData({
                        ...applicationData,
                        portfolioUrl: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    GitHub Profile
                  </label>
                  <Input
                    placeholder="https://github.com/usuario"
                    value={applicationData.githubUrl}
                    onChange={(e) =>
                      setApplicationData({
                        ...applicationData,
                        githubUrl: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Mensagem (opcional)
                  </label>
                  <Textarea
                    placeholder="Conte um pouco sobre você e por que está interessado nesta vaga..."
                    value={applicationData.message}
                    onChange={(e) =>
                      setApplicationData({
                        ...applicationData,
                        message: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            )}

            <DialogFooter>
              {applied ? (
                <Button
                  onClick={() => setShowApplicationDialog(false)}
                  className="bg-[#00008b] text-white hover:bg-blue-800"
                >
                  Fechar
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setShowApplicationDialog(false)}
                  >
                    Cancelar
                  </Button>
                  <Button
                    onClick={submitApplication}
                    className="bg-[#00008b] text-white hover:bg-blue-800"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Candidatura
                  </Button>
                </>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
