"use client";

import { ArrowRight, Undo2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Sidebar() {
  return (
    <div className="bg-[#00008b] text-white w-80 min-h-screen p-6 flex flex-col gap-6">
      <div className="border-t-2 border-white w-full" />
      <div>
        <Link href="/Frontend/Vagas">
          <Button className="bg-white text-[#00008b] hover:bg-gray-200 w-16 h-8 rounded-none">
            <Undo2 />
          </Button>
        </Link>
      </div>

      <div className="border-t-2 border-white" />

      <div className="bg-[#0824A3] text-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-2">Tech+</h2>
        <p className="mb-4 text-sm font-light">
          Somos uma empresa inovadora que atua no mercado nacional oferecendo
          soluções de alta qualidade e foco total na experiência do cliente.
        </p>
        <Link href="/Frontend/Vagas/Candidate">
          <Button className="bg-white text-[#00008b] hover:bg-blue-200 w-40 rounded-none flex items-center justify-center gap-2">
            Candidate-se
            <ArrowRight size={18} className="text-[#00008b] mb-0.9" />
          </Button>
        </Link>
      </div>
      <div className="mt-6 space-y-2 text-sm">
        <p>
          <span className="font-bold">Minimum Qualification:</span> Bachelor
        </p>
        <p>
          <span className="font-bold">Experience Level:</span> Mid level
        </p>
        <p>
          <span className="font-bold">Experience Length:</span> 2 years
        </p>
        <p>
          <span className="font-bold">Location:</span> San Francisco, USA
        </p>
        <p>
          <span className="font-bold">Application Deadline:</span> 12/08/2022
        </p>
        <p>
          <span className="font-bold">Salary Range:</span> $ 105,000 - 150,000
        </p>
      </div>
    </div>
  );
}
