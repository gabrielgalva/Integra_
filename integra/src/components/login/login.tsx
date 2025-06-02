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
import Image from "next/image";
import Logo from "@/assets/Brasao.png";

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
    } catch {
      // Tratar erro
    }
  };

  return (
    <div className="flex h-screen">
      <div className="hidden md:flex w-1/2 bg-[#00008b] items-center justify-center p-8">
        <Image
          src={Logo}
          alt="Logo Integre"
          width={300}
          height={300}
          className="object-contain"
        />
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center bg-white px-6">
        <div className="max-w-md w-full space-y-8">
          <h2 className="text-3xl font-extrabold text-[#00008b] text-center">
            Acesse sua conta
          </h2>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <Input
                {...form.register("email")}
                placeholder="seuemail@exemplo.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Senha</label>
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

            <Button
              type="submit"
              className="w-full bg-[#00008b] text-white hover:bg-blue-800 font-semibold"
              disabled={isLoading}
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>

            <div className="text-center text-sm text-gray-700">
              <p>
                Ainda não tem uma conta?{" "}
                <Link href="/Aluno" className="text-blue-600 hover:underline">
                  Clique aqui
                </Link>
              </p>
              <p>
                Conheça mais sobre o projeto{" "}
                <Link href="/Aluno" className="text-blue-600 hover:underline">
                  clicando aqui
                </Link>
                .
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
