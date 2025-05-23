"use client";

import React from "react";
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
import { useCreateFront } from "@/services/hooks/createFront";

const subscriptionSchema = z.object({
  email: z.string().email("Digite um e-mail válido"),
  nomeCompleto: z.string().min(1, "Nome é obrigatório"),
  linkedin: z.string().min(1, "Linkedin é obrigatório"),
  github: z.string().min(1, "Github é obrigatório"),
  matricula: z.string().min(1, "Matrícula é obrigatório"),
  password: z
    .string()
    .min(6, "A senha deve ter no mínimo 6 caracteres")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/,
      "A senha deve conter ao menos uma letra maiúscula, uma letra minúscula, um número e um caractere especial"
    ),
});

type SubscriptionData = z.infer<typeof subscriptionSchema>;

interface RegisterProps {
  redirectPath: string;
}

const Register: React.FC<RegisterProps> = ({}) => {
  const form = useForm<SubscriptionData>({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      email: "",
      nomeCompleto: "",
      linkedin: "",
      github: "",
      matricula: "",
      password: "",
    },
  });
  const { trigger } = useCreateFront();

  const router = useRouter();

  const onSubmit = async (data: SubscriptionData) => {
    try {
      const frontData = {
        nomeCompleto: data.nomeCompleto,
        email: data.email,
        password: data.password,
        matricula: data.matricula,
        linkedin: data.linkedin,
        github: data.github,
      };
      await trigger(frontData);
      router.push("/Frontend/Login");
    } catch (error) {
      console.error("Erro ao cadastrar aluno:", error);
      alert("Erro ao cadastrar aluno. Tente novamente."); // Exibindo um alerta para o usuário
    }
  };
  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-2 text-[#00008b]">Cadastre-se</h2>
      <p className="text-gray-600 mb-6">
        Preencha todos os campos e cadastre-se.
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Coluna Esquerda */}
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="m@exemplo.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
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
              <FormField
                control={form.control}
                name="nomeCompleto"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome completo</FormLabel>
                    <FormControl>
                      <Input placeholder="Nome completo" {...field} />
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
                    <FormLabel>Linkedin</FormLabel>
                    <FormControl>
                      <Input placeholder="linkedin.com/" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4">
              <FormField
                control={form.control}
                name="github"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Github</FormLabel>
                    <FormControl>
                      <Input placeholder="github.com/" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="matricula"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Matrícula</FormLabel>
                    <FormControl>
                      <Input placeholder="Matrícula" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              type="submit"
              className="bg-[#00008b] text-white hover:bg-blue-800 w-100"
            >
              Cadastre-se
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default Register;
