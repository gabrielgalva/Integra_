"use client";

import React, { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { useForm } from "react-hook-form";
import { Input } from "../ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Card, CardContent } from "../ui/card";
import { User, Building, GraduationCap } from "lucide-react";
import {
  registerAluno,
  registerEmpresa,
  registerUniversidade,
} from "@/services/auth";

const registerSchema = z.object({
  tipoUsuario: z.enum(["aluno", "empresa", "universidade"], {
    required_error: "Selecione o tipo de usuário",
  }),
  nome: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.string().email("Digite um e-mail válido"),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
  // Campos condicionais baseados no tipo
  especializacao: z.enum(["Frontend", "Backend", "Database"]).optional(),
  matricula: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  cnpj: z.string().optional(),
  nomeInstituicao: z.string().optional(),
});

type RegisterData = z.infer<typeof registerSchema>;

const RegisterUnificado: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const form = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      nome: "",
      email: "",
      password: "",
    },
  });

  const tipoUsuario = form.watch("tipoUsuario");

  const onSubmit = async (data: RegisterData) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      let result;

      switch (data.tipoUsuario) {
        case "aluno":
          result = await registerAluno({
            nome: data.nome,
            email: data.email,
            password: data.password,
            matricula: data.matricula,
            especializacao: data.especializacao,
            linkedIn: data.linkedin,
            gitHub: data.github,
          });
          break;

        case "empresa":
          result = await registerEmpresa({
            nome: data.nome,
            email: data.email,
            password: data.password,
            cnpj: data.cnpj,
          });
          break;

        case "universidade":
          result = await registerUniversidade({
            nome: data.nome,
            email: data.email,
            password: data.password,
            nomeInstituicao: data.nomeInstituicao,
          });
          break;
      }

      if (result?.sucesso) {
        // Cadastro realizado com sucesso
        alert(result.mensagem);
        router.push(`/Login?tipo=${data.tipoUsuario}`);
      } else {
        setErrorMessage(
          result?.mensagem || "Erro ao realizar cadastro. Tente novamente."
        );
      }
    } catch (error) {
      console.error("Erro ao registrar:", error);
      setErrorMessage("Erro ao conectar com o servidor. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const getTipoInfo = () => {
    switch (tipoUsuario) {
      case "aluno":
        return {
          icon: <User className="w-6 h-6" />,
          title: "Estudante de Tecnologia",
          description: "Acesse cursos de Frontend, Backend e Database",
        };
      case "empresa":
        return {
          icon: <Building className="w-6 h-6" />,
          title: "Empresa Parceira",
          description: "Encontre os melhores talentos em tecnologia",
        };
      case "universidade":
        return {
          icon: <GraduationCap className="w-6 h-6" />,
          title: "Instituição de Ensino",
          description: "Gerencie seus cursos e estudantes",
        };
      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-[#00008b] mb-2">Criar Conta</h2>
        <p className="text-gray-600">
          Escolha o tipo de conta e preencha seus dados
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Mensagem de erro */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {errorMessage}
            </div>
          )}

          {/* Seleção do tipo de usuário */}
          <FormField
            control={form.control}
            name="tipoUsuario"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg font-semibold">
                  Tipo de Conta
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Selecione o tipo de conta" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="aluno">
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4" />
                        <div>
                          <div className="font-medium">Estudante</div>
                          <div className="text-sm text-gray-500">
                            Cursos de Tecnologia
                          </div>
                        </div>
                      </div>
                    </SelectItem>
                    <SelectItem value="empresa">
                      <div className="flex items-center gap-3">
                        <Building className="w-4 h-4" />
                        <div>
                          <div className="font-medium">Empresa</div>
                          <div className="text-sm text-gray-500">
                            Buscar talentos
                          </div>
                        </div>
                      </div>
                    </SelectItem>
                    <SelectItem value="universidade">
                      <div className="flex items-center gap-3">
                        <GraduationCap className="w-4 h-4" />
                        <div>
                          <div className="font-medium">Universidade</div>
                          <div className="text-sm text-gray-500">
                            Gestão acadêmica
                          </div>
                        </div>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Card informativo baseado no tipo selecionado */}
          {tipoUsuario && (
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="pt-4">
                <div className="flex items-center gap-3">
                  <div className="text-blue-600">{getTipoInfo()?.icon}</div>
                  <div>
                    <h4 className="font-semibold text-blue-900">
                      {getTipoInfo()?.title}
                    </h4>
                    <p className="text-blue-700 text-sm">
                      {getTipoInfo()?.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Campos básicos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="nome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {tipoUsuario === "empresa"
                      ? "Nome da Empresa"
                      : tipoUsuario === "universidade"
                      ? "Nome da Instituição"
                      : "Nome Completo"}
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="Digite o nome" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="email@exemplo.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Senha</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Campos específicos para aluno */}
          {tipoUsuario === "aluno" && (
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-900">
                Informações do Estudante
              </h4>

              <FormField
                control={form.control}
                name="especializacao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Área de Especialização</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione sua especialização" />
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="matricula"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Matrícula</FormLabel>
                      <FormControl>
                        <Input placeholder="Número da matrícula" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="linkedin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>LinkedIn</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="linkedin.com/in/usuario"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="github"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>GitHub</FormLabel>
                    <FormControl>
                      <Input placeholder="github.com/usuario" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {/* Campos específicos para empresa */}
          {tipoUsuario === "empresa" && (
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-900">
                Informações da Empresa
              </h4>

              <FormField
                control={form.control}
                name="cnpj"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CNPJ</FormLabel>
                    <FormControl>
                      <Input placeholder="00.000.000/0000-00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {/* Campos específicos para universidade */}
          {tipoUsuario === "universidade" && (
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-900">
                Informações da Instituição
              </h4>

              <FormField
                control={form.control}
                name="nomeInstituicao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome Oficial da Instituição</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nome completo da universidade"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          <div className="flex justify-center pt-4">
            <Button
              type="submit"
              className="bg-[#00008b] text-white hover:bg-blue-800 w-full max-w-md h-12 text-lg font-semibold"
              disabled={isLoading}
            >
              {isLoading ? "Criando conta..." : "Criar Conta"}
            </Button>
          </div>

          <div className="text-center text-sm text-gray-600">
            Já tem uma conta?{" "}
            <button
              type="button"
              onClick={() => router.push("/Login")}
              className="text-blue-600 hover:underline font-medium"
            >
              Fazer login
            </button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default RegisterUnificado;
