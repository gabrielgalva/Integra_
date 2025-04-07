"use client";

import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SubHeader from "../header/sub-header";

const tabs = [
  { key: "visualizar", label: "Visualizar Vagas" },
  { key: "divulgar", label: "Divulgar Vagas" },
];

const CompanyPage = () => {
  const [activeTab, setActiveTab] = useState("visualizar");

  return (
    <div>
      <SubHeader
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="p-6">
        {activeTab === "visualizar" && (
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Vagas</h2>
              <Button>Criar Vaga</Button>
            </div>
            <table className="w-full text-left border shadow rounded-md overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2">Título</th>
                  <th className="p-2">Área</th>
                  <th className="p-2">Data de Publicação</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-2">Desenvolvedor Backend</td>
                  <td className="p-2">Tecnologia</td>
                  <td className="p-2">07/04/2025</td>
                </tr>
                <tr className="border-t">
                  <td className="p-2">Designer UI/UX</td>
                  <td className="p-2">Design</td>
                  <td className="p-2">05/04/2025</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "divulgar" && (
          <div className="mt-8 border shadow p-6 rounded-xl space-y-4 max-w-xl mx-auto">
            <h2 className="text-xl font-bold mb-4">Divulgar Nova Vaga</h2>
            <form className="space-y-4">
              <div>
                <label className="block font-medium">Título da Vaga</label>
                <Input placeholder="Ex: Desenvolvedor Backend" />
              </div>
              <div>
                <label className="block font-medium">Área</label>
                <Input placeholder="Ex: Tecnologia" />
              </div>
              <div>
                <label className="block font-medium">Descrição</label>
                <Input placeholder="Descreva a vaga..." />
              </div>
              <Button type="submit">Cadastrar Vaga</Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyPage;
