"use client";

import React, { useState } from "react";
import Header from "@/components/header/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  MapPin,
  DollarSign,
  Briefcase,
  Clock,
  Building,
  Send,
  CheckCircle,
} from "lucide-react";

interface Job {
  id: string;
  title: string;
  company: string;
  area: string;
  level: string;
  location: string;
  contractType: string;
  salary: { min: number; max: number };
  description: string;
  requirements: string[];
  benefits: string[];
  remote: boolean;
  hybrid: boolean;
  matchPercentage: number;
  postedDate: Date;
}

export default function VagasFrontend() {
  const links = [
    { href: "/Frontend/Curso", label: "Cursos" },
    { href: "/Frontend/Ranking", label: "Ranking" },
    { href: "/Frontend/Projetos", label: "Projetos" },
    { href: "/Frontend/Vagas", label: "Vagas" },
  ];

  const [jobs] = useState<Job[]>([
    {
      id: "1",
      title: "Desenvolvedor React Júnior",
      company: "TechCorp",
      area: "Frontend",
      level: "Júnior",
      location: "São Paulo, SP",
      contractType: "CLT",
      salary: { min: 3000, max: 5000 },
      description:
        "Buscamos desenvolvedor React para integrar nosso time de desenvolvimento de aplicações web modernas.",
      requirements: ["React", "JavaScript", "TypeScript", "CSS"],
      benefits: ["Vale alimentação", "Plano de saúde", "Home office"],
      remote: true,
      hybrid: false,
      matchPercentage: 95,
      postedDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    },
    {
      id: "2",
      title: "Frontend Developer Pleno",
      company: "InnovaSoft",
      area: "Frontend",
      level: "Pleno",
      location: "Rio de Janeiro, RJ",
      contractType: "PJ",
      salary: { min: 6000, max: 9000 },
      description:
        "Desenvolvedor experiente em React e Next.js para projetos enterprise.",
      requirements: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      benefits: ["Flexibilidade de horário", "Equipamentos"],
      remote: false,
      hybrid: true,
      matchPercentage: 88,
      postedDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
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

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setShowApplicationDialog(true);
    setApplied(false);
  };

  const submitApplication = () => {
    // Integrar com API para enviar candidatura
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

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return "Hoje";
    if (days === 1) return "Ontem";
    return `Há ${days} dias`;
  };

  const getWorkMode = (job: Job) => {
    if (job.remote) return "Remoto";
    if (job.hybrid) return "Híbrido";
    return "Presencial";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header links={links} showAvatar={true} />

      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#00008b] mb-2">
            Vagas Frontend Disponíveis
          </h1>
          <p className="text-gray-600">
            Encontre as melhores oportunidades para sua área
          </p>
        </div>

        <div className="space-y-6">
          {jobs.map((job) => (
            <Card
              key={job.id}
              className="hover:shadow-lg transition-shadow border-l-4 border-l-[#00008b]"
            >
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-[#00008b]">
                        {job.title}
                      </h3>
                      <Badge className="bg-green-100 text-green-800">
                        {job.matchPercentage}% compatível
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Building className="w-4 h-4" />
                      <span className="font-medium">{job.company}</span>
                    </div>
                  </div>
                  <Badge variant="secondary">{job.level}</Badge>
                </div>

                <p className="text-gray-700 mb-4 line-clamp-2">
                  {job.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    {job.contractType}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {getWorkMode(job)}
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    {formatSalary(job.salary.min)} -{" "}
                    {formatSalary(job.salary.max)}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Requisitos:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map((req, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {req}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="text-sm text-gray-500">
                    Publicado {formatDate(job.postedDate)}
                  </span>
                  <Button
                    onClick={() => handleApply(job)}
                    className="bg-[#00008b] hover:bg-blue-700"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Candidatar-se
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {jobs.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhuma vaga disponível
              </h3>
              <p className="text-gray-500">
                Novas vagas serão publicadas em breve
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Dialog de Candidatura */}
      <Dialog
        open={showApplicationDialog}
        onOpenChange={setShowApplicationDialog}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-[#00008b]">
              {applied
                ? "Candidatura Enviada!"
                : `Candidatar-se - ${selectedJob?.title}`}
            </DialogTitle>
          </DialogHeader>

          {!applied ? (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-[#00008b] mb-2">
                  Informações da Vaga
                </h4>
                <div className="space-y-1 text-sm">
                  <p>
                    <strong>Empresa:</strong> {selectedJob?.company}
                  </p>
                  <p>
                    <strong>Localização:</strong> {selectedJob?.location}
                  </p>
                  <p>
                    <strong>Salário:</strong>{" "}
                    {selectedJob &&
                      `${formatSalary(selectedJob.salary.min)} - ${formatSalary(
                        selectedJob.salary.max
                      )}`}
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Link do Portfólio *
                </label>
                <Input
                  placeholder="https://seu-portfolio.com"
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
                <label className="text-sm font-medium mb-2 block">
                  GitHub Profile *
                </label>
                <Input
                  placeholder="https://github.com/seu-usuario"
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
                <label className="text-sm font-medium mb-2 block">
                  Mensagem para o Recrutador
                </label>
                <Textarea
                  placeholder="Conte por que você é o candidato ideal para esta vaga..."
                  rows={4}
                  value={applicationData.message}
                  onChange={(e) =>
                    setApplicationData({
                      ...applicationData,
                      message: e.target.value,
                    })
                  }
                />
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Importante:</strong> Seu portfólio será enviado
                  diretamente para a empresa. Certifique-se de que está
                  atualizado com seus melhores projetos.
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Candidatura Enviada com Sucesso!
              </h3>
              <p className="text-gray-600 mb-4">
                Seu portfólio foi enviado para{" "}
                <strong>{selectedJob?.company}</strong>. Você receberá uma
                notificação quando houver novidades.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg text-left">
                <h4 className="font-semibold text-[#00008b] mb-2">
                  Próximos passos:
                </h4>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• A empresa analisará seu portfólio</li>
                  <li>• Você receberá feedback em até 7 dias úteis</li>
                  <li>• Fique atento às notificações no sistema</li>
                </ul>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            {!applied ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => setShowApplicationDialog(false)}
                >
                  Cancelar
                </Button>
                <Button
                  className="bg-[#00008b] hover:bg-blue-700"
                  onClick={submitApplication}
                  disabled={
                    !applicationData.portfolioUrl || !applicationData.githubUrl
                  }
                >
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Candidatura
                </Button>
              </>
            ) : (
              <Button
                className="bg-[#00008b] hover:bg-blue-700"
                onClick={() => setShowApplicationDialog(false)}
              >
                Fechar
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
