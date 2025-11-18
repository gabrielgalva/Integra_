"use client";

import React, { useState, useEffect } from "react";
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
import {
  criarVaga,
  atualizarVaga,
  deletarVaga,
  VagaDTO,
  getMinhasVagas,
} from "@/services/vagas";

const JobManagementSystem: React.FC = () => {
  const [jobs, setJobs] = useState<VagaDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState<VagaDTO | null>(null);

  interface JobFormData {
    titulo: string;
    especializacao: string;
    nivelExperiencia: string;
    localizacao: string;
    tipoContrato: string;
    salarioMin: string;
    salarioMax: string;
    descricao: string;
    requisitos: string;
    beneficios: string;
    modalidade: string;
  }

  const { register, handleSubmit, reset, setValue } = useForm<JobFormData>();

  useEffect(() => {
    carregarVagas();
  }, []);

  async function carregarVagas() {
    setLoading(true);
    const empresaId = localStorage.getItem("userId");
    if (empresaId) {
      const dados = await getMinhasVagas(parseInt(empresaId));
      setJobs(dados);
    }
    setLoading(false);
  }

  const onSubmit = async (data: JobFormData) => {
    const empresaId = localStorage.getItem("userId");
    if (!empresaId) {
      alert("Você precisa estar logado");
      return;
    }

    const vagaData = {
      titulo: data.titulo,
      descricao: data.descricao,
      requisitos: data.requisitos,
      beneficios: data.beneficios,
      salarioMin: parseFloat(data.salarioMin),
      salarioMax: parseFloat(data.salarioMax),
      localizacao: data.localizacao,
      tipoContrato: data.tipoContrato,
      modalidade: data.modalidade,
      especializacao: data.especializacao,
      nivelExperiencia: data.nivelExperiencia,
      empresaId: parseInt(empresaId),
    };

    if (editingJob) {
      const resultado = await atualizarVaga(editingJob.id, vagaData);
      if (resultado) {
        await carregarVagas();
      }
    } else {
      const resultado = await criarVaga(vagaData);
      if (resultado) {
        await carregarVagas();
      }
    }

    handleCloseForm();
  };

  const handleCloseForm = () => {
    setShowJobForm(false);
    setEditingJob(null);
    reset();
  };

  const handleEdit = (job: VagaDTO) => {
    setEditingJob(job);
    setValue("titulo", job.titulo);
    setValue("especializacao", job.especializacao);
    setValue("nivelExperiencia", job.nivelExperiencia);
    setValue("localizacao", job.localizacao || "");
    setValue("tipoContrato", job.tipoContrato);
    setValue("salarioMin", job.salarioMin?.toString() || "");
    setValue("salarioMax", job.salarioMax?.toString() || "");
    setValue("descricao", job.descricao);
    setValue("requisitos", job.requisitos || "");
    setValue("beneficios", job.beneficios || "");
    setValue("modalidade", job.modalidade);
    setShowJobForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja excluir esta vaga?")) {
      const resultado = await deletarVaga(id);
      if (resultado) {
        await carregarVagas();
      }
    }
  };

  const formatSalary = (value?: number) => {
    if (!value) return "A combinar";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getStatusBadge = (status: string) => {
    const ativo = status === "Ativa" || status === "ativa";
    return ativo ? (
      <Badge className="bg-green-100 text-green-800">Ativa</Badge>
    ) : (
      <Badge className="bg-red-100 text-red-800">Inativa</Badge>
    );
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Carregando vagas...</p>
      </div>
    );
  }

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
          {jobs.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhuma vaga cadastrada
              </h3>
              <p className="text-gray-600 mb-4">
                Comece criando sua primeira vaga
              </p>
              <Button
                onClick={() => setShowJobForm(true)}
                className="bg-[#00008b] hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Cadastrar Vaga
              </Button>
            </div>
          ) : (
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
                        <p className="font-medium">{job.titulo}</p>
                        <p className="text-sm text-gray-500">
                          {job.tipoContrato}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{job.especializacao}</Badge>
                    </TableCell>
                    <TableCell>{job.nivelExperiencia}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <MapPin className="w-3 h-3" />
                        {job.localizacao}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatSalary(job.salarioMin)} -{" "}
                        {formatSalary(job.salarioMax)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4 text-gray-500" />
                        <span className="font-medium">
                          {job.totalCandidaturas || 0}
                        </span>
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
          )}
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
                {...register("titulo", { required: true })}
                placeholder="Ex: Desenvolvedor React Júnior"
              />
            </div>

            {/* Área e Nível */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Área *</label>
                <Select
                  onValueChange={(value) => setValue("especializacao", value)}
                >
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
                <Select
                  onValueChange={(value) => setValue("nivelExperiencia", value)}
                >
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
                  {...register("localizacao", { required: true })}
                  placeholder="Ex: São Paulo, SP"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Tipo de Contrato *
                </label>
                <Select
                  onValueChange={(value) => setValue("tipoContrato", value)}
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
                  {...register("salarioMin", { required: true })}
                  placeholder="3000"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Salário Máximo (R$) *
                </label>
                <Input
                  type="number"
                  {...register("salarioMax", { required: true })}
                  placeholder="5000"
                />
              </div>
            </div>

            {/* Modalidade de Trabalho */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Modalidade de Trabalho *
              </label>
              <Select onValueChange={(value) => setValue("modalidade", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Remoto">Remoto</SelectItem>
                  <SelectItem value="Híbrido">Híbrido</SelectItem>
                  <SelectItem value="Presencial">Presencial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Descrição */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Descrição da Vaga *
              </label>
              <Textarea
                {...register("descricao", { required: true })}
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
                {...register("requisitos", { required: true })}
                placeholder="React, JavaScript, TypeScript, CSS"
              />
            </div>

            {/* Benefícios */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Benefícios (separados por vírgula) *
              </label>
              <Input
                {...register("beneficios", { required: true })}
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
