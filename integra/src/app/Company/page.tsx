"use client";

import React, { useState } from "react";
import HeaderCompany from "@/components/company/header";
import { Button } from "@/components/ui/button";
import JobManagementSystem from "@/components/company/job-management";
import CompanyPage from "@/components/company/company";

export default function Company() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "vagas">(
    "dashboard"
  );

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderCompany />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-[#00008b] text-white p-6 space-y-4">
          <h2 className="text-2xl font-bold mb-6">Painel Empresa</h2>
          <Button
            variant={activeTab === "dashboard" ? "secondary" : "ghost"}
            className={`w-full justify-start text-lg ${
              activeTab === "dashboard"
                ? "bg-blue-900 text-white"
                : "hover:bg-blue-900 hover:text-white"
            }`}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </Button>
          <Button
            variant={activeTab === "vagas" ? "secondary" : "ghost"}
            className={`w-full justify-start text-lg ${
              activeTab === "vagas"
                ? "bg-blue-900 text-white"
                : "hover:bg-blue-900 hover:text-white"
            }`}
            onClick={() => setActiveTab("vagas")}
          >
            Gerenciar Vagas
          </Button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-gray-50">
          {activeTab === "dashboard" && <CompanyPage />}
          {activeTab === "vagas" && (
            <div className="p-6">
              <JobManagementSystem />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
