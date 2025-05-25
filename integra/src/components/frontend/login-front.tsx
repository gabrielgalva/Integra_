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
import { useLoginFront } from "@/services/hooks/useLoginFront";

const loginSchema = z.object({
  email: z.string().email("Digite um e-mail válido"),
    senha: z
      .string()
      .min(6, "A senha deve ter no mínimo 6 caracteres")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/,
        "A senha deve conter ao menos uma letra maiúscula, uma letra minúscula, um número e um caractere especial"
      ),
});

type LoginData = z.infer<typeof loginSchema>;
interface LoginProps {
  redirectPath: string;
}
const Login: React.FC<LoginProps> = ({}) => {
  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      senha: "",
    },
  });
  const router = useRouter();
  const { login, isLoading } = useLoginFront();
  const onSubmit = async (data: LoginData) => {
    try {
      await login(data.email, data.senha); // Login bem-sucedido
      router.push("/Frontend/Curso"); // Redireciona apenas se o login der certo
    } catch (err: unknown) {
      console.error("Erro ao fazer login:", err);

      // Verifica se o erro é uma instância de Error
      if (err instanceof Error) {
        alert(
          err.message || "Erro ao fazer login. Verifique suas credenciais."
        );
      } else {
        alert("Erro desconhecido. Tente novamente.");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white shadow-lg rounded-xl p-8">
      <h2 className="text-2xl font-semibold mb-6 text-[#00008b]">Login</h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
          <div className="flex justify-center">
            <Button
              type="submit"
              className="w-[300px] font-semibold bg-[#00008b] text-white hover:bg-blue-800"
              disabled={isLoading}
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default Login;
