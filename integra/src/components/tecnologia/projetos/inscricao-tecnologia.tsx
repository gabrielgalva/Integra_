"use client";

import React, { useState, useEffect } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Undo2, CheckCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { getProjetos, inscreverProjeto, ProjetoDTO } from "@/services/projetos";

const inscricaoSchema = z.object({
  projetoId: z.number().min(1, "Selecione um projeto"),
  motivacao: z
    .string()
    .min(50, "Descreva sua motivação com pelo menos 50 caracteres"),
  portfolioUrl: z
    .string()
    .url("Digite uma URL válida")
    .optional()
    .or(z.literal("")),
});

type InscricaoData = z.infer<typeof inscricaoSchema>;

interface InscricaoTecnologiaProps {
  setActiveTab: (tab: string) => void;
}

const InscricaoTecnologia: React.FC<InscricaoTecnologiaProps> = ({
  setActiveTab,
}) => {
  const [projetos, setProjetos] = useState<ProjetoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [inscricaoRealizada, setInscricaoRealizada] = useState(false);
  const [inscricoesProjeto, setInscricoesProjeto] = useState<number[]>([]);

  const [jaInscrito] = useState<Record<number, boolean>>({});

  const form = useForm<InscricaoData>({
    resolver: zodResolver(inscricaoSchema),
    defaultValues: {
      projetoId: undefined,
      motivacao: "",
      portfolioUrl: "",
    },
  });

  useEffect(() => {
    carregarProjetos();
    carregarInscricoes();
  }, []);

  const carregarProjetos = async () => {
    const data = await getProjetos();
    setProjetos(data);
    setLoading(false);
  };

  const carregarInscricoes = async () => {
    const alunoId = localStorage.getItem("userId");
    if (!alunoId) return;
    // Buscar projetos que o aluno já está inscrito
    const response = await fetch(
      `/api/Projetos/MeusProjetos?alunoId=${alunoId}`
    );
    if (response.ok) {
      const data = await response.json();
      setInscricoesProjeto(data.map((i: any) => i.projeto.id));
    }
  };

  const onSubmit = async (data: InscricaoData) => {
    try {
      const alunoId = localStorage.getItem("userId");
      if (!alunoId) return;

      await inscreverProjeto(
        {
          projetoId: data.projetoId, // usar campo correto
          motivacao: data.motivacao,
        },
        parseInt(alunoId)
      );

      setInscricaoRealizada(true);
      // Recarregar inscrições para garantir atualização
      await carregarInscricoes();
      // NÃO redirecionar mais para /Tecnologia/Curso
    } catch (err) {
      console.error("Erro na inscrição:", err);
    }
  };

  if (inscricaoRealizada) {
    return (
      <div>
        <div className="mb-6">
          <Button
            onClick={() => {
              setInscricaoRealizada(false);
              setActiveTab("sobre");
            }}
            className="bg-[#00008b] text-white hover:bg-blue-800 w-16 h-10 rounded-none"
          >
            <Undo2 />
          </Button>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="border-green-500 border-2">
            <CardContent className="p-12 text-center">
              <CheckCircle className="w-20 h-20 mx-auto mb-6 text-green-600" />
              <h2 className="text-3xl font-bold text-green-700 mb-4">
                Inscrição Realizada com Sucesso!
              </h2>
              <p className="text-xl text-gray-700 mb-6">
                Você se inscreveu neste projeto. Aguarde os próximos passos.
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-blue-900 mb-3 text-lg">
                  Próximos Passos
                </h3>
                <ul className="text-left text-blue-800 space-y-2">
                  <li>
                    ✓ Sua inscrição está sendo analisada pela universidade
                  </li>
                  <li>✓ Você receberá uma notificação quando for aprovado</li>
                  <li>✓ Aguarde o contato da equipe do projeto</li>
                  <li>✓ Prepare-se para começar a desenvolver!</li>
                </ul>
              </div>

              <Button
                onClick={() => setActiveTab("sobre")}
                className="bg-[#00008b] hover:bg-blue-700 px-8"
              >
                Ver Outros Projetos
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <Button
          onClick={() => setActiveTab("sobre")}
          className="bg-[#00008b] text-white hover:bg-blue-800 w-16 h-10 rounded-none"
        >
          <Undo2 />
        </Button>
      </div>

      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-2xl font-semibold mb-6 text-[#00008b]">
          Inscreva-se em um Projeto
        </h2>
        <p className="text-gray-600 mb-6">
          Preencha o formulário abaixo para participar de um projeto integrado
          de tecnologia.
        </p>

        {loading ? (
          <p className="text-center py-8 text-gray-600">
            Carregando projetos...
          </p>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="projetoId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Selecione o Projeto</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={field.value ? String(field.value) : undefined}
                      defaultValue={
                        field.value ? String(field.value) : undefined
                      }
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Escolha um projeto" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {projetos
                          .filter((p) => !inscricoesProjeto.includes(p.id))
                          .map((projeto) => (
                            <SelectItem
                              key={projeto.id}
                              value={projeto.id.toString()}
                            >
                              {projeto.titulo} (
                              {projeto.vagasDisponiveis - projeto.vagasOcupadas}{" "}
                              vagas)
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="motivacao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Por que você quer participar deste projeto?
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Conte-nos sobre sua motivação, expectativas e o que espera aprender com este projeto..."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="portfolioUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Link do Portfólio (Opcional)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://github.com/seu-usuario ou seu-portfolio.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">
                  Após a Inscrição
                </h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Análise da sua inscrição pela universidade</li>
                  <li>• Formação das equipes multidisciplinares</li>
                  <li>• Notificação sobre aprovação</li>
                  <li>• Início do desenvolvimento do projeto</li>
                </ul>
              </div>

              <div className="flex justify-center">
                <Button
                  type="submit"
                  className="w-[300px] font-semibold bg-[#00008b] text-white hover:bg-blue-800"
                >
                  Confirmar Inscrição
                </Button>
              </div>
            </form>
          </Form>
        )}
      </div>
    </div>
  );
};

export default InscricaoTecnologia;
