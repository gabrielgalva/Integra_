import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useCreateCompany } from "@/services/hooks/createCompany";

const subscriptionSchema = z.object({
  email: z.string().email("Digite um e-mail válido"),
  nomeEmpresa: z.string().min(1, "Nome da empresa é obrigatório"),
  cnpj: z.string().min(1, "CNPJ é obrigatório"),
  endereco: z.string().min(1, "Endereço é obrigatório"),
  nomeResponsavel: z.string().min(1, "Nome do responsável é obrigatório"),
  cargoResponsavel: z.string().min(1, "Cargo do responsável é obrigatório"),
  senha: z
    .string()
    .min(6, "A senha deve ter no mínimo 6 caracteres")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/,
      "A senha deve conter ao menos uma letra maiúscula, uma letra minúscula, um número e um caractere especial"
    ),
});

type SubscriptionData = z.infer<typeof subscriptionSchema>;

const Subscription = () => {
  const form = useForm<SubscriptionData>({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      email: "",
      nomeEmpresa: "",
      cnpj: "",
      endereco: "",
      nomeResponsavel: "",
      cargoResponsavel: "",
      senha: "",
    },
  });

  const router = useRouter();
  const { trigger, isMutating } = useCreateCompany();
  const onSubmit = async (data: SubscriptionData) => {
    try {
      const companyData = {
        nomeEmpresa: data.nomeEmpresa,
        cnpj: data.cnpj,
        endereco: data.endereco,
        nomeResponsavel: data.nomeResponsavel,
        cargoResponsavel: data.cargoResponsavel,
        email: data.email,
        senha: data.senha,
      };
      await trigger(companyData);
      router.push("/Login-Empresa");
    } catch (error) {
      console.error("Erro ao cadastrar empresa:", error);
      alert("Erro ao cadastrar empresa. Tente novamente."); // Exibindo um alerta para o usuário
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-2 text-[#00008b]">
        Cadastre sua empresa
      </h2>
      <p className="text-gray-600 mb-6">
        Preencha todos os campos e cadastre sua empresa.
      </p>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label>Email</label>
            <Input
              {...form.register("email")}
              placeholder="empresa@exemplo.com"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-red-500">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label>Nome da Empresa</label>
            <Input
              {...form.register("nomeEmpresa")}
              placeholder="Nome da empresa"
            />
            {form.formState.errors.nomeEmpresa && (
              <p className="text-sm text-red-500">
                {form.formState.errors.nomeEmpresa.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label>CNPJ</label>
            <Input
              {...form.register("cnpj")}
              placeholder="00.000.000/0001-00"
            />
            {form.formState.errors.cnpj && (
              <p className="text-sm text-red-500">
                {form.formState.errors.cnpj.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label>Endereço</label>
            <Input
              {...form.register("endereco")}
              placeholder="Endereço da empresa"
            />
            {form.formState.errors.endereco && (
              <p className="text-sm text-red-500">
                {form.formState.errors.endereco.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label>Nome do Responsável</label>
            <Input
              {...form.register("nomeResponsavel")}
              placeholder="Responsável"
            />
            {form.formState.errors.nomeResponsavel && (
              <p className="text-sm text-red-500">
                {form.formState.errors.nomeResponsavel.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label>Cargo do Responsável</label>
            <Input
              {...form.register("cargoResponsavel")}
              placeholder="Cargo do responsável(chefe ou rh)"
            />
            {form.formState.errors.cargoResponsavel && (
              <p className="text-sm text-red-500">
                {form.formState.errors.cargoResponsavel.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label>Senha</label>
            <Input
              type="password"
              {...form.register("senha")}
              placeholder="••••••••"
            />
            {form.formState.errors.senha && (
              <p className="text-sm text-red-500">
                {form.formState.errors.senha.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <Button type="submit" className="bg-[#00008b] text-white">
            {isMutating ? "Cadastrando..." : "Cadastre sua empresa"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Subscription;
