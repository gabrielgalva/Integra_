"use client";

import React, { useState } from "react";
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import SubHeader from "../header/sub-header";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const tabs = [
  { key: "visualizar", label: "Visualizar Vagas" },
  { key: "divulgar", label: "Divulgar Vagas" },
];

const vagas = [
  {
    id: "001",
    status: "Aberta",
    area: "Backend",
    descricao: "Desenvolvimento de APIs REST com Node.js.",
  },
  {
    id: "002",
    status: "Pendente",
    area: "Frontend",
    descricao: "Criação de interfaces com React e Tailwind.",
  },
  {
    id: "003",
    status: "Fechada",
    area: "Database",
    descricao: "Administração e modelagem de banco de dados PostgreSQL.",
  },
];

const subscriptionSchema = z.object({
  nome: z.string().min(1, "Nome da vaga é obrigatório"),
  descricao: z.string().min(1, "Descrição é obrigatória"),
  area: z.string().min(1, "Área é obrigatória"),
});

type SubscriptionData = z.infer<typeof subscriptionSchema>;

const CompanyPage = () => {
  const [activeTab, setActiveTab] = useState("visualizar");
  const router = useRouter();

  const form = useForm<SubscriptionData>({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      nome: "",
      descricao: "",
      area: "",
    },
  });

  const onSubmit = (data: SubscriptionData) => {
    console.log("Nova vaga criada:", data);
    setActiveTab("visualizar");
  };

  return (
    <div>
      <SubHeader
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="p-6">
        {activeTab === "visualizar" && (
          <div className="items-center justify-center flex flex-col">
            <div className="mt-8 mx-auto">
              <div className="flex justify-between items-center gap-140 mb-4">
                <h2 className="text-3xl font-bold">
                  Visualize suas vagas publicadas
                </h2>
                <Button
                  className="bg-[#00008b] text-white hover:bg-blue-800 w-40 h-12"
                  onClick={() => setActiveTab("divulgar")}
                >
                  Criar Vaga
                </Button>
              </div>
            </div>

            <div className="flex p-4 items-center justify-center">
              <Table className="shadow rounded-md border w-150">
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Área</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vagas.map((vaga) => (
                    <TableRow key={vaga.id}>
                      <TableCell>{vaga.id}</TableCell>
                      <TableCell className="text-black">
                        {vaga.status}
                      </TableCell>
                      <TableCell className="text-black flex items-center gap-2">
                        {vaga.area}
                        <Eye
                          className="cursor-pointer text-black"
                          onClick={() => router.push(`/Company/${vaga.id}`)}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {activeTab === "divulgar" && (
          <div className="mt-8 border shadow p-6 rounded-xl space-y-4 max-w-xl mx-auto">
            <h2 className="text-xl font-medium mb-4 text-[#00008b]">
              Publique sua vaga
            </h2>
            <p className="text-gray-600 mb-6">
              Preencha todos os campos e publique sua vaga.
            </p>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="nome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome da vaga" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="descricao"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descrição</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Descrição da vaga" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="area"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Área</FormLabel>
                      <FormControl>
                        <Input placeholder="Tecnologia" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-center">
                  <Button
                    type="submit"
                    className="bg-[#00008b] text-white font-light hover:bg-blue-800 w-50 h-14"
                  >
                    Publicar
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyPage;
