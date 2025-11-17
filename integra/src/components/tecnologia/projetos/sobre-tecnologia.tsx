import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Clock, Code2, Database, Globe } from "lucide-react";

interface SobreTecnologiaProps {
  setActiveTab: (tab: string) => void;
}

const SobreTecnologia: React.FC<SobreTecnologiaProps> = ({ setActiveTab }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header do Projeto */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-[#00008b]">
          NextGen Tech - Projeto Integrado
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Uma plataforma completa de desenvolvimento que integra Frontend,
          Backend e Banco de Dados em um projeto colaborativo e inovador
        </p>
        <div className="flex justify-center gap-2">
          <Badge variant="outline" className="flex items-center gap-1">
            <Globe className="w-4 h-4" />
            Frontend
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <Code2 className="w-4 h-4" />
            Backend
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <Database className="w-4 h-4" />
            Database
          </Badge>
        </div>
      </div>

      {/* Informações do Projeto */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#00008b]">
              <Calendar className="w-5 h-5" />
              Duração
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">6 meses</p>
            <p className="text-sm text-gray-600">
              Projeto em equipe multidisciplinar
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#00008b]">
              <Users className="w-5 h-5" />
              Equipe
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">3-4 pessoas</p>
            <p className="text-sm text-gray-600">
              1 Frontend, 1 Backend, 1 Database + 1 opcional
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#00008b]">
              <Clock className="w-5 h-5" />
              Dedicação
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">10h/semana</p>
            <p className="text-sm text-gray-600">Flexibilidade de horários</p>
          </CardContent>
        </Card>
      </div>

      {/* Descrição Detalhada */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#00008b]">Sobre o Projeto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            O NextGen Tech é um projeto integrado que simula um ambiente real de
            desenvolvimento, onde estudantes das três especializações trabalham
            juntos para criar uma solução tecnológica completa. Este projeto
            visa preparar os alunos para o mercado de trabalho, desenvolvendo
            tanto habilidades técnicas quanto soft skills essenciais.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-600 flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Frontend
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Interface responsiva</li>
                <li>• UX/UI moderno</li>
                <li>• React/Next.js</li>
                <li>• Testes unitários</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-green-600 flex items-center gap-2">
                <Code2 className="w-4 h-4" />
                Backend
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• APIs RESTful</li>
                <li>• Autenticação JWT</li>
                <li>• Node.js/Express</li>
                <li>• Documentação</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-purple-600 flex items-center gap-2">
                <Database className="w-4 h-4" />
                Database
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Modelagem de dados</li>
                <li>• Otimização de queries</li>
                <li>• Backup e segurança</li>
                <li>• Performance</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benefícios */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#00008b]">
            O que você vai ganhar?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Experiência prática em projeto real</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Trabalho em equipe multidisciplinar</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Portfolio profissional completo</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Mentoria especializada</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Certificado de participação</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Network com outros desenvolvedores</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Preparação para o mercado</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">✓</span>
                <span>Possibilidade de contratação</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <div className="text-center">
        <Button
          onClick={() => setActiveTab("inscrição")}
          size="lg"
          className="bg-[#00008b] text-white hover:bg-blue-800 px-8 py-3"
        >
          Inscreva-se no Projeto
        </Button>
      </div>
    </div>
  );
};

export default SobreTecnologia;
