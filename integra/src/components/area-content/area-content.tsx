import React from "react";

import { Button } from "../ui/button";
import { Undo2 } from "lucide-react";
import Link from "next/link";

interface AreaContentProps {
  title: string;
  description: string;
  question: string;
  options: string[];
  backLink: string;
  signupLink: string;
}

const AreaContent: React.FC<AreaContentProps> = ({
  title,
  description,
  question,
  options,
  backLink,
  signupLink,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="mt-6 ml-6">
        <Link href={backLink}>
          <Button
            variant="ghost"
            className="bg-[#00008b] text-white hover:bg-blue-800 w-12 h-10"
          >
            <Undo2 />
          </Button>
        </Link>
      </div>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="bg-gray-50 rounded-2xl shadow-lg p-8 w-full max-w-6xl">
          <section className="max-w-3xl mx-auto space-y-10">
            <header className="text-center space-y-2">
              <h1 className="text-4xl font-bold text-[#00008b]">{title}</h1>
              <p className="text-lg text-gray-700 mt-8 font-bold px-4">
                {description}
              </p>
            </header>

            <article className="bg-[#00008b] text-white rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-semibold text-center mb-6">
                {question}
              </h2>
              <ul className="list-decimal list-inside space-y-3 text-base">
                {options.map((option, index) => (
                  <li key={index}>{option}</li>
                ))}
              </ul>
            </article>

            <div className="flex justify-center">
              <Link href={signupLink}>
                <Button className="bg-[#00008b] text-white hover:bg-blue-800 px-6 py-3 w-60 h-12 text-base">
                  Clique para se inscrever!
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AreaContent;
