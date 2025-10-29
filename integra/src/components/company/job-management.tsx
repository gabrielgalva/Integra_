"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Edit, Trash2, Briefcase, MapPin } from "lucide-react";
import { useForm } from "react-hook-form";

interface JobPosting {
  id: string;
  title: string;
  area: "Frontend" | "Backend" | "Database" | "Fullstack";
  level: "Júnior" | "Pleno" | "Sênior";
  location: string;
  contractType: "CLT" | "PJ" | "Estágio" | "Freelance";
  salary: {
    min: number;
    max: number;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  remote: boolean;
  hybrid: boolean;
  companyName: string;
  applicants: number;
  status: "Ativa" | "Pausada" | "Encerrada";
  createdAt: Date;
}

const JobManagementSystem: React.FC = () => {
  const [jobs, setJobs] = useState<JobPosting[]>([
    {
      id: "1",
      title: "Desenvolvedor React Jr",
      area: "Frontend",
      level: "Júnior",
      location: "São Paulo, SP",
      contractType: "CLT",
      salary: { min: 3000, max: 5000 },
      description: "Desenvolvimento de interfaces com React",
      requirements: ["React", "JavaScript", "CSS"],
      benefits: ["Vale alimentação", "Plano de saúde"],
      remote: true,
      hybrid: false,
      companyName: "TechCorp",
      applicants: 12,
      status: "Ativa",
      createdAt: new Date(),
    },
  ]);

  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState<JobPosting | null>(null);
  interface JobFormData {
    title: string;
    area: string;
    level: string;
    location: string;
    contractType: string;
    salaryMin: string;
    salaryMax: string;
    description: string;
    requirements: string;
    benefits: string;
    workMode: string;
  }
  
  const { register, handleSubmit, reset, setValue } = useForm<JobFormData>();
  
  const onSubmit = (data: JobFormData) => {
    const newJob: JobPosting = {
      id: editingJob?.id || Date.now().toString(),
      title: data.title,
      area: data.area as "Frontend" | "Backend" | "Database" | "Fullstack",
      level: data.level as "Júnior" | "Pleno" | "Sênior",
      location: data.location,
      contractType: data.contractType as "CLT" | "PJ" | "Estágio" | "Freelance",
      salary: {
        min: parseInt(data.salaryMin),
        max: parseInt(data.salaryMax),
      },
      description: data.description,
      requirements: data.requirements.split(",").map((r: string) => r.trim()),
      benefits: data.benefits.split(",").map((b: string) => b.trim()),
      remote: data.workMode === "remote",
      hybrid: data.workMode === "hybrid",
      companyName: "TechCorp", // Pegar do contexto da empresa logada
      applicants: editingJob?.applicants || 0,
      status: "Ativa",
      createdAt: editingJob?.createdAt || new Date(),
    };

    if (editingJob) {
      setJobs(jobs.map((j) => (j.id === editingJob.id ? newJob : j)));
    } else {
      setJobs([...jobs, newJob]);
    }

    handleCloseForm();
  };

  const handleCloseForm = () => {
    setShowJobForm(false);
    setEditingJob(null);
    reset();
  };

  const handleEdit = (job: JobPosting) => {
    setEditingJob(job);
    setValue("title", job.title);
    setValue("area", job.area);
    setValue("level", job.level);
    setValue("location", job.location);
    setValue("contractType", job.contractType);
    setValue("salaryMin", job.salary.min.toString());
    setValue("salaryMax", job.salary.max.toString());
    setValue("description", job.description);
    setValue("requirements", job.requirements.join(", "));
    setValue("benefits", job.benefits.join(", "));
    setValue(
      "workMode",
      job.remote ? "remote" : job.hybrid ? "hybrid" : "onsite"
    );
    setShowJobForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta vaga?")) {
      setJobs(jobs.filter((j) => j.id !== id));
    }
  };

  const handleToggleStatus = (id: string) => {
    setJobs(
      jobs.map((j) =>
        j.id === id
          ? { ...j, status: j.status === "Ativa" ? "Pausada" : "Ativa" }
          : j
      )
    );
  };

  const formatSalary = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getStatusBadge = (status: JobPosting["status"]) => {
    const styles = {
      Ativa: "bg-green-100 text-green-800",
      Pausada: "bg-yellow-100 text-yellow-800",
      Encerrada: "bg-red-100 text-red-800",
    };
    return <Badge className={styles[status]}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl text-[#00008b]">
                Gerenciar Vagas
              </CardTitle>
              <p className="text-gray-600 mt-1">
                Cadastre e gerencie as vagas da sua empresa
              </p>
            </div>
            <Button
              onClick={() => setShowJobForm(true)}
              className="bg-[#00008b] hover:bg-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nova Vaga
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vaga</TableHead>
                <TableHead>Área</TableHead>
                <TableHead>Nível</TableHead>
                <TableHead>Localização</TableHead>
                <TableHead>Salário</TableHead>
                <TableHead>Candidatos</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{job.title}</p>
                      <p className="text-sm text-gray-500">
                        {job.contractType}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{job.area}</Badge>
                  </TableCell>
                  <TableCell>{job.level}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="w-3 h-3" />
                      {job.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {formatSalary(job.salary.min)} -{" "}
                      {formatSalary(job.salary.max)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4 text-gray-500" />
                      <span className="font-medium">{job.applicants}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(job.status)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(job)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleStatus(job.id)}
                      >
                        {job.status === "Ativa" ? "Pausar" : "Ativar"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(job.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog de Cadastro/Edição */}
      <Dialog open={showJobForm} onOpenChange={handleCloseForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-[#00008b]">
              {editingJob ? "Editar Vaga" : "Cadastrar Nova Vaga"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Título */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Título da Vaga *
              </label>
              <Input
                {...register("title", { required: true })}
                placeholder="Ex: Desenvolvedor React Júnior"
              />
            </div>

            {/* Área e Nível */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Área *</label>
                <Select onValueChange={(value) => setValue("area", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a área" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Frontend">Frontend</SelectItem>
                    <SelectItem value="Backend">Backend</SelectItem>
                    <SelectItem value="Database">Database</SelectItem>
                    <SelectItem value="Fullstack">Fullstack</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Nível *
                </label>
                <Select onValueChange={(value) => setValue("level", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o nível" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Júnior">Júnior</SelectItem>
                    <SelectItem value="Pleno">Pleno</SelectItem>
                    <SelectItem value="Sênior">Sênior</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Localização e Tipo de Contrato */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Localização *
                </label>
                <Input
                  {...register("location", { required: true })}
                  placeholder="Ex: São Paulo, SP"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Tipo de Contrato *
                </label>
                <Select
                  onValueChange={(value) => setValue("contractType", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CLT">CLT</SelectItem>
                    <SelectItem value="PJ">PJ</SelectItem>
                    <SelectItem value="Estágio">Estágio</SelectItem>
                    <SelectItem value="Freelance">Freelance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Faixa Salarial */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Salário Mínimo (R$) *
                </label>
                <Input
                  type="number"
                  {...register("salaryMin", { required: true })}
                  placeholder="3000"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Salário Máximo (R$) *
                </label>
                <Input
                  type="number"
                  {...register("salaryMax", { required: true })}
                  placeholder="5000"
                />
              </div>
            </div>

            {/* Modalidade de Trabalho */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Modalidade de Trabalho *
              </label>
              <Select onValueChange={(value) => setValue("workMode", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Remoto</SelectItem>
                  <SelectItem value="hybrid">Híbrido</SelectItem>
                  <SelectItem value="onsite">Presencial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Descrição */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Descrição da Vaga *
              </label>
              <Textarea
                {...register("description", { required: true })}
                placeholder="Descreva as responsabilidades e atividades do cargo..."
                rows={4}
              />
            </div>

            {/* Requisitos */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Requisitos (separados por vírgula) *
              </label>
              <Input
                {...register("requirements", { required: true })}
                placeholder="React, JavaScript, TypeScript, CSS"
              />
            </div>

            {/* Benefícios */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Benefícios (separados por vírgula) *
              </label>
              <Input
                {...register("benefits", { required: true })}
                placeholder="Vale alimentação, Plano de saúde, Home office"
              />
            </div>

            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={handleCloseForm}>
                Cancelar
              </Button>
              <Button type="submit" className="bg-[#00008b] hover:bg-blue-700">
                {editingJob ? "Atualizar Vaga" : "Cadastrar Vaga"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default JobManagementSystem;
