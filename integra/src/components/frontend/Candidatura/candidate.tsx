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
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Undo2 } from "lucide-react";

const subscriptionSchema = z.object({
  email: z.string().email("Digite um e-mail válido"),
  nome: z.string().min(1, "Nome é obrigatório"),
  github: z.string().min(1, "Github do responsável é obrigatório"),
  linkedin: z.string().min(1, "Linkedin é obrigatório"),
});

type SubscriptionData = z.infer<typeof subscriptionSchema>;

const Candidatar = () => {
  const form = useForm<SubscriptionData>({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      email: "",
      nome: "",
      github: "",
      linkedin: "",
    },
  });
  const router = useRouter();
  const onSubmit = (data: SubscriptionData) => {
    console.log("Dados enviados:", data);
    router.push("/Frontend/Vagas");
  };

  return (
    <div>
      <Link href={"/Frontend/Vagas"}>
        <Button className="bg-[#00008b] text-white mt-4 hover:bg-blue-800 w-16 h-10 rounded-none">
          <Undo2 />
        </Button>
      </Link>
      <div className="max-w-xl mx-auto mt-10 bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-[#00008b]">Candidate-se</h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  name="nome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome </FormLabel>
                      <FormControl>
                        <Input placeholder="Nome " {...field} />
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
            </div>

            <div className="flex justify-center">
              <Button
                type="submit"
                className="bg-[#00008b] text-white hover:bg-blue-800 w-80"
              >
                Candidate-se
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Candidatar;
