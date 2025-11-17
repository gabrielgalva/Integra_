"use client";

import React from "react";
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
import { useRouter } from "next/navigation";
import { Undo2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const inscricaoSchema = z.object({
  email: z.string().email("Digite um e-mail válido"),
  senha: z
    .string()
    .min(6, "A senha deve ter no mínimo 6 caracteres")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/,
      "A senha deve conter ao menos uma letra maiúscula, uma letra minúscula, um número e um caractere especial"
    ),
  especializacao: z.enum(["Frontend", "Backend", "Database"], {
    required_error: "Selecione sua especialização",
  }),
  experiencia: z.enum(["Iniciante", "Intermediario", "Avancado"], {
    required_error: "Selecione seu nível de experiência",
  }),
  motivacao: z
    .string()
    .min(50, "Descreva sua motivação com pelo menos 50 caracteres"),
});

type InscricaoData = z.infer<typeof inscricaoSchema>;

interface InscricaoTecnologiaProps {
  setActiveTab: (tab: string) => void;
}

const InscricaoTecnologia: React.FC<InscricaoTecnologiaProps> = ({
  setActiveTab,
}) => {
  const form = useForm<InscricaoData>({
    resolver: zodResolver(inscricaoSchema),
    defaultValues: {
      email: "",
      senha: "",
      motivacao: "",
    },
  });

  const router = useRouter();

  const onSubmit = async (data: InscricaoData) => {
    try {
      console.log("Inscrição realizada:", data);
      alert(
        "Inscrição realizada com sucesso! Você receberá um e-mail com mais detalhes."
      );
      router.push("/Tecnologia/Curso");
    } catch (err) {
      console.error("Erro na inscrição:", err);
    }
  };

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
          Inscreva-se no NextGen Tech
        </h2>
        <p className="text-gray-600 mb-6">
          Preencha o formulário abaixo para participar do projeto integrado de
          tecnologia.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="seu.email@exemplo.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="senha"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="especializacao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sua Especialização</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione sua área" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Frontend">
                          Frontend Development
                        </SelectItem>
                        <SelectItem value="Backend">
                          Backend Development
                        </SelectItem>
                        <SelectItem value="Database">
                          Database Management
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="experiencia"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nível de Experiência</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione seu nível" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Iniciante">Iniciante</SelectItem>
                        <SelectItem value="Intermediario">
                          Intermediário
                        </SelectItem>
                        <SelectItem value="Avancado">Avançado</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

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

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">
                Próximos Passos
              </h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Análise da sua inscrição (2-3 dias úteis)</li>
                <li>• Formação das equipes multidisciplinares</li>
                <li>• Kick-off meeting com sua equipe</li>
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
      </div>
    </div>
  );
};

export default InscricaoTecnologia;
