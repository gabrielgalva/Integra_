"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLogin } from "@/services/hooks/login";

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

const Login = () => {
  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      senha: "",
    },
  });

  const router = useRouter();
  const { login, isLoading, error } = useLogin();
  const onSubmit = async (data: LoginData) => {
    try {
      const redirectTo = await login(data.email, data.senha);
      router.push(redirectTo);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      // tratar erro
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
