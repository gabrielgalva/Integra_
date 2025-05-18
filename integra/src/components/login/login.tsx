"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLoginCompany } from "@/services/hooks/useLoginCompany";

const loginSchema = z.object({
  email: z.string().email("Digite um e-mail válido"),
  senha: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
});

type LoginData = z.infer<typeof loginSchema>;

const Login = () => {
  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      senha: "",
    },
  });

  const router = useRouter();
  const { login, isLoading, error } = useLoginCompany();
  const onSubmit = async (data: LoginData) => {
    try {
      await login(data.email, data.senha); // Login bem-sucedido
      router.push("/Company"); // Redireciona apenas se o login der certo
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <label>Email</label>
          <Input
            {...form.register("email")}
            placeholder="seuemail@exemplo.com"
          />
        </div>
        <div className="space-y-4">
          <label>Senha</label>
          <Input
            type="password"
            {...form.register("senha")}
            placeholder="••••••••"
          />
        </div>

        {error && (
          <p className="text-red-600 text-sm text-center">
            E-mail ou senha inválidos.
          </p>
        )}

        <div className="flex justify-center">
          <Button
            type="submit"
            className="w-[300px] font-semibold bg-[#00008b] text-white hover:bg-blue-800"
            disabled={isLoading}
          >
            {isLoading ? "Entrando..." : "Entrar"}
          </Button>
        </div>
        <div className="text-center mt-4">
          <p>
            Ainda não tem uma conta?{" "}
            <Link href="/Aluno" className="text-blue-600 hover:underline">
              Clique aqui
            </Link>
          </p>
          <p>
            Conheça mais sobre nosso projeto{" "}
            <Link href="/Aluno" className="text-blue-600 hover:underline">
              clicando aqui
            </Link>
            .
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
