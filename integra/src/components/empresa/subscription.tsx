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
  companyName: z.string().min(1, "Nome da empresa é obrigatório"),
  cnpj: z.string().min(1, "CNPJ é obrigatório"),
  address: z.string().min(1, "Endereço é obrigatório"),
  responsibleName: z.string().min(1, "Nome do responsável é obrigatório"),
  responsibleRole: z.string().min(1, "Cargo do responsável é obrigatório"),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
});

type SubscriptionData = z.infer<typeof subscriptionSchema>;

const Subscription = () => {
  const form = useForm<SubscriptionData>({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      email: "",
      companyName: "",
      cnpj: "",
      address: "",
      responsibleName: "",
      responsibleRole: "",
      password: "",
    },
  });

  const router = useRouter();
  const { trigger, isMutating } = useCreateCompany();
  const onSubmit = async (data: SubscriptionData) => {
    try {
      const companyData = {
        companyName: data.companyName,
        cnpj: data.cnpj,
        address: data.address,
        responsibleName: data.responsibleName,
        responsibleRole: data.responsibleRole,
        email: data.email,
        password: data.password,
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
              {...form.register("companyName")}
              placeholder="Nome da empresa"
            />
            {form.formState.errors.companyName && (
              <p className="text-sm text-red-500">
                {form.formState.errors.companyName.message}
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
              {...form.register("address")}
              placeholder="Endereço da empresa"
            />
            {form.formState.errors.address && (
              <p className="text-sm text-red-500">
                {form.formState.errors.address.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label>Nome do Responsável</label>
            <Input
              {...form.register("responsibleName")}
              placeholder="Responsável"
            />
            {form.formState.errors.responsibleName && (
              <p className="text-sm text-red-500">
                {form.formState.errors.responsibleName.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label>Cargo do Responsável</label>
            <Input
              {...form.register("responsibleRole")}
              placeholder="Cargo do responsável"
            />
            {form.formState.errors.responsibleRole && (
              <p className="text-sm text-red-500">
                {form.formState.errors.responsibleRole.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label>Senha</label>
            <Input
              type="password"
              {...form.register("password")}
              placeholder="••••••••"
            />
            {form.formState.errors.password && (
              <p className="text-sm text-red-500">
                {form.formState.errors.password.message}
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
