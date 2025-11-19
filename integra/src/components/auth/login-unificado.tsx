"use client";

import React, { useState, useEffect } from "react";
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
import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Card, CardContent } from "../ui/card";
import { User, Building, GraduationCap, ArrowRight } from "lucide-react";
import { login } from "@/services/auth";

const loginSchema = z.object({
  tipoUsuario: z.enum(["aluno", "empresa", "universidade"], {
    required_error: "Selecione o tipo de usuário",
  }),
  email: z.string().email("Digite um e-mail válido"),
  senha: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
});

type LoginData = z.infer<typeof loginSchema>;

const LoginUnificado: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();

  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      senha: "",
    },
  });

  // Detectar tipo do parâmetro URL
  useEffect(() => {
    const tipoFromUrl = searchParams.get("tipo");
    if (
      tipoFromUrl &&
      ["aluno", "empresa", "universidade"].includes(tipoFromUrl)
    ) {
      form.setValue("tipoUsuario", tipoFromUrl as LoginData["tipoUsuario"]);
    }
  }, [searchParams, form]);

  const tipoUsuario = form.watch("tipoUsuario");

  const onSubmit = async (data: LoginData) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const result = await login({
        email: data.email,
        senha: data.senha,
        tipoUsuario: data.tipoUsuario,
      });

      if (result.sucesso && result.token && result.usuario) {
        // Salva os dados do usuário no localStorage
        localStorage.setItem("authToken", result.token);
        localStorage.setItem("userType", result.usuario.tipoUsuario);
        localStorage.setItem("userId", result.usuario.id.toString());
        localStorage.setItem("userName", result.usuario.nome);

        // LOG para debug - REMOVER em produção
        console.log("[LOGIN DEBUG FRONTEND]", {
          userId: result.usuario.id,
          userName: result.usuario.nome,
          userType: result.usuario.tipoUsuario,
          savedInLocalStorage: localStorage.getItem("userId"),
        });

        // Redireciona baseado no tipo de usuário
        switch (result.usuario.tipoUsuario) {
          case "aluno":
            router.push("/Tecnologia/Curso");
            break;
          case "empresa":
            router.push("/Company");
            break;
          case "universidade":
            router.push("/University");
            break;
        }
      } else {
        setErrorMessage(
          result.mensagem || "Erro ao fazer login. Verifique suas credenciais."
        );
      }
    } catch (error) {
      console.error("Erro ao fazer login:", error);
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
          title: "Portal do Estudante",
          description: "Acesse seus cursos, projetos e ranking",
          redirectText: "Ir para área de cursos",
        };
      case "empresa":
        return {
          icon: <Building className="w-6 h-6" />,
          title: "Portal da Empresa",
          description: "Busque talentos e gerencie vagas",
          redirectText: "Ir para portal de talentos",
        };
      case "universidade":
        return {
          icon: <GraduationCap className="w-6 h-6" />,
          title: "Portal Acadêmico",
          description: "Gerencie cursos e acompanhe relatórios",
          redirectText: "Ir para painel administrativo",
        };
      default:
        return null;
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-[#00008b] mb-2">Entrar</h2>
        <p className="text-gray-600">Acesse sua conta na plataforma Integra</p>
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
                            Área de tecnologia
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
                            Portal de talentos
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
                <div className="flex items-center justify-between">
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
                  <div className="text-blue-600">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Campos de login */}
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

          <FormField
            control={form.control}
            name="senha"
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

          <div className="flex justify-center pt-4">
            <Button
              type="submit"
              className="bg-[#00008b] text-white hover:bg-blue-800 w-full h-12 text-lg font-semibold"
              disabled={isLoading || !tipoUsuario}
            >
              {isLoading
                ? "Entrando..."
                : tipoUsuario
                ? `Entrar como ${
                    tipoUsuario === "aluno"
                      ? "Estudante"
                      : tipoUsuario === "empresa"
                      ? "Empresa"
                      : "Universidade"
                  }`
                : "Entrar"}
            </Button>
          </div>

          <div className="text-center text-sm text-gray-600">
            Não tem uma conta?{" "}
            <button
              type="button"
              onClick={() => router.push("/Register")}
              className="text-blue-600 hover:underline font-medium"
            >
              Criar conta
            </button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default LoginUnificado;
