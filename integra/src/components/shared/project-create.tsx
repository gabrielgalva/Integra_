import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createProjeto } from "@/services/projetos";

const defaultValues = {
  titulo: "",
  descricao: "",
  especializacao: "",
  dificuldade: "Intermediário",
  vagasDisponiveis: 5,
  dataInicio: "",
  dataFim: "",
  pontuacaoRecompensa: 50,
};

interface ProjectCreateProps {
  tipoUsuario: "empresa" | "universidade";
}

export default function ProjectCreateShared({
  tipoUsuario,
}: ProjectCreateProps) {
  const [form, setForm] = useState(defaultValues);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) throw new Error("Usuário não logado");
      const data: any = {
        ...form,
        vagasDisponiveis: Number(form.vagasDisponiveis),
        pontuacaoRecompensa: Number(form.pontuacaoRecompensa),
      };
      if (tipoUsuario === "empresa") data.empresaId = Number(userId);
      if (tipoUsuario === "universidade") data.universidadeId = Number(userId);
      await createProjeto(data);
      setSuccess("Projeto criado com sucesso!");
      setForm(defaultValues);
    } catch (err: any) {
      setError(err.message || "Erro ao criar projeto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto bg-white p-8 rounded shadow space-y-4"
    >
      <h2 className="text-2xl font-bold mb-4">Criar Novo Projeto</h2>
      {success && (
        <div className="bg-green-100 text-green-800 p-2 rounded">{success}</div>
      )}
      {error && (
        <div className="bg-red-100 text-red-800 p-2 rounded">{error}</div>
      )}
      <Input
        name="titulo"
        placeholder="Título do Projeto"
        value={form.titulo}
        onChange={handleChange}
        required
      />
      <Textarea
        name="descricao"
        placeholder="Descrição"
        value={form.descricao}
        onChange={handleChange}
        required
      />
      <Input
        name="especializacao"
        placeholder="Especialização (Frontend, Backend, etc)"
        value={form.especializacao}
        onChange={handleChange}
        required
      />
      <Input
        name="dificuldade"
        placeholder="Dificuldade"
        value={form.dificuldade}
        onChange={handleChange}
        required
      />
      <Input
        name="vagasDisponiveis"
        type="number"
        placeholder="Vagas Disponíveis"
        value={form.vagasDisponiveis}
        onChange={handleChange}
        required
      />
      <Input
        name="dataInicio"
        type="date"
        placeholder="Data de Início"
        value={form.dataInicio}
        onChange={handleChange}
        required
      />
      <Input
        name="dataFim"
        type="date"
        placeholder="Data de Fim"
        value={form.dataFim}
        onChange={handleChange}
        required
      />
      <Input
        name="pontuacaoRecompensa"
        type="number"
        placeholder="Pontuação de Recompensa"
        value={form.pontuacaoRecompensa}
        onChange={handleChange}
        required
      />
      <Button
        type="submit"
        className="w-full bg-[#00008b] text-white"
        disabled={loading}
      >
        {loading ? "Criando..." : "Criar Projeto"}
      </Button>
    </form>
  );
}
