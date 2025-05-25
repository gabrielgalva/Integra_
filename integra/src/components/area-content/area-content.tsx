import React from "react";
import ContentLayout from "../content/content";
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
    <div className="min-h-screen flex flex-col">
      <div className="mt-8">
        <Link href={backLink}>
          <Button className="bg-[#00008b] text-white hover:bg-blue-800 w-16 h-10 rounded-none">
            <Undo2 />
          </Button>
        </Link>
      </div>

      <div className="flex items-center justify-center px-4 py-12 flex-1">
        <ContentLayout>
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl text-[#00008b] font-bold p-6">{title}</h1>
            <p className="text-md mb-8 px-6">{description}</p>

            <div className="flex flex-col items-center">
              <div className="bg-[#00008b] text-white rounded-xl p-6 mb-6 shadow-md w-100">
                <h2 className="text-xl font-semibold mb-4 text-center">
                  {question}
                </h2>
                <ul className="list-decimal list-inside space-y-2">
                  {options.map((option, index) => (
                    <li key={index} className="text-base">
                      {option}
                    </li>
                  ))}
                </ul>
              </div>

              <Link href={signupLink}>
                <Button className="bg-[#00008b] text-white px-6 py-3 mb-8 hover:bg-blue-800 w-60 h-10">
                  Clique para se inscrever!
                </Button>
              </Link>
            </div>
          </div>
        </ContentLayout>
      </div>
    </div>
  );
};

export default AreaContent;
