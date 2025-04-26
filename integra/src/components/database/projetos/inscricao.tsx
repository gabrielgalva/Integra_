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

const inscricaoSchema = z.object({
  email: z.string().email("Digite um e-mail válido"),
  senha: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
});

type InscricaoData = z.infer<typeof inscricaoSchema>;

interface InscricaoProps {
  redirectPath: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

const Inscricao: React.FC<InscricaoProps> = ({
  redirectPath,
  setActiveTab,
}) => {
  const form = useForm<InscricaoData>({
    resolver: zodResolver(inscricaoSchema),
    defaultValues: {
      email: "",
      senha: "",
    },
  });

  const router = useRouter();

  const onSubmit = (data: InscricaoData) => {
    console.log("Inscrição Realizada:", data);
    router.push(redirectPath);
  };

  return (
    <div>
      <div className="">
        <Button
          onClick={() => setActiveTab("sobre")}
          className="bg-[#00008b] text-white hover:bg-blue-800 w-16 h-10 rounded-none"
        >
          <Undo2 />
        </Button>
      </div>

      <div className="max-w-md mx-auto mt-20 bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-2xl font-semibold mb-6 text-[#00008b]">
          Inscreva-se
        </h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="seuemail@exemplo.com" {...field} />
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
              >
                Entrar
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Inscricao;
