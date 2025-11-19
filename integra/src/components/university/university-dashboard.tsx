"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import {
  Users,
  GraduationCap,
  Briefcase,
  TrendingUp,
  Award,
  BookOpen,
  Target,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import {
  getDashboardUniversidade,
  DashboardUniversidadeDTO,
} from "@/services/dashboard";
import GerenciarCursos from "./gerenciar-cursos";
import AvaliacaoPortfolio from "./avaliacao-portfolio";
import RankingCursosComponent from "@/components/shared/ranking-cursos";
import CursosPopularesComponent from "@/components/shared/cursos-populares";

interface AreaPerformance {
  area: string;
  students: number;
  employmentRate: number;
  averageGrade: number;
  completedCourses: number;
}

interface MonthlyData {
  month: string;
  enrollments: number;
  completions: number;
  employments: number;
}

interface JobPlacement {
  company: string;
  positions: number;
  area: string;
  averageSalary: number;
}

const UniversityDashboard: React.FC = () => {
  const [timeframe, setTimeframe] = useState("6months");
  const [selectedArea, setSelectedArea] = useState("all");
  const [dashboardData, setDashboardData] =
    useState<DashboardUniversidadeDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [universidadeId, setUniversidadeId] = useState<number>(0);

  useEffect(() => {
    carregarDashboard();
  }, []);

  async function carregarDashboard() {
    setLoading(true);
    const userId = localStorage.getItem("userId");
    if (userId) {
      const id = parseInt(userId);
      setUniversidadeId(id);
      const dados = await getDashboardUniversidade(id);
      setDashboardData(dados);
    }
    setLoading(false);
  }

  const areaPerformance: AreaPerformance[] = [
    {
      area: "Frontend",
      students: 456,
      employmentRate: 85.2,
      averageGrade: 8.6,
      completedCourses: 342,
    },
    {
      area: "Backend",
      students: 389,
      employmentRate: 89.1,
      averageGrade: 8.8,
      completedCourses: 298,
    },
    {
      area: "Database",
      students: 402,
      employmentRate: 82.7,
      averageGrade: 8.2,
      completedCourses: 276,
    },
  ];

  const monthlyData: MonthlyData[] = [
    { month: "Jan", enrollments: 89, completions: 34, employments: 28 },
    { month: "Fev", enrollments: 95, completions: 42, employments: 35 },
    { month: "Mar", enrollments: 112, completions: 51, employments: 41 },
    { month: "Abr", enrollments: 98, completions: 47, employments: 39 },
    { month: "Mai", enrollments: 125, completions: 58, employments: 48 },
    { month: "Jun", enrollments: 134, completions: 62, employments: 52 },
  ];

  const jobPlacements: JobPlacement[] = [
    {
      company: "TechCorp",
      positions: 12,
      area: "Frontend",
      averageSalary: 4500,
    },
    {
      company: "InnovaSoft",
      positions: 8,
      area: "Backend",
      averageSalary: 5200,
    },
    {
      company: "DataSolutions",
      positions: 6,
      area: "Database",
      averageSalary: 5800,
    },
    {
      company: "StartupTech",
      positions: 15,
      area: "Fullstack",
      averageSalary: 4200,
    },
    {
      company: "CloudTech",
      positions: 9,
      area: "Backend",
      averageSalary: 5500,
    },
  ];

  const skillsDistribution = [
    { name: "React/Next.js", value: 35, color: "#3B82F6" },
    { name: "Node.js", value: 28, color: "#10B981" },
    { name: "Python", value: 22, color: "#F59E0B" },
    { name: "Database", value: 15, color: "#EF4444" },
  ];

  const courseCompletion = [
    { course: "React Básico", completed: 94, total: 120, rate: 78.3 },
    { course: "Node.js API", completed: 78, total: 95, rate: 82.1 },
    { course: "MongoDB", completed: 85, total: 110, rate: 77.3 },
    { course: "TypeScript", completed: 67, total: 80, rate: 83.8 },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600">Carregando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#00008b]">
            Dashboard da Universidade
          </h1>
          <p className="text-gray-600 mt-1">
            {dashboardData?.nomeUniversidade ||
              "Acompanhe o desempenho e estatísticas dos alunos"}
          </p>
        </div>

        <div className="flex gap-4">
          <Select value={selectedArea} onValueChange={setSelectedArea}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Área" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as Áreas</SelectItem>
              <SelectItem value="frontend">Frontend</SelectItem>
              <SelectItem value="backend">Backend</SelectItem>
              <SelectItem value="database">Database</SelectItem>
            </SelectContent>
          </Select>

          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">3 meses</SelectItem>
              <SelectItem value="6months">6 meses</SelectItem>
              <SelectItem value="1year">1 ano</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPIs Cards - Atualizados com dados reais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Alunos Ativos
                </p>
                <p className="text-2xl font-bold text-[#00008b]">
                  {(dashboardData?.totalAlunos || 0).toLocaleString()}
                </p>
                <p className="text-xs text-green-600 mt-1">
                  ↑ Atualizado em tempo real
                </p>
              </div>
              <Users className="w-8 h-8 text-[#00008b]" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Taxa de Empregabilidade
                </p>
                <p className="text-2xl font-bold text-[#00008b]">
                  {dashboardData?.taxaEmpregabilidade?.toFixed(1) || "0.0"}%
                </p>
                <p className="text-xs text-green-600 mt-1">Alunos empregados</p>
              </div>
              <Briefcase className="w-8 h-8 text-[#00008b]" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Cursos Ativos
                </p>
                <p className="text-2xl font-bold text-[#00008b]">
                  {dashboardData?.totalCursos || 0}
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  Com alunos inscritos
                </p>
              </div>
              <Award className="w-8 h-8 text-[#00008b]" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Projetos & Grupos
                </p>
                <p className="text-2xl font-bold text-[#00008b]">
                  {dashboardData?.totalProjetos || 0}
                </p>
                <p className="text-xs text-purple-600 mt-1">
                  Desempenho integrado
                </p>
              </div>
              <GraduationCap className="w-8 h-8 text-[#00008b]" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs para diferentes visualizações */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="ranking">Ranking</TabsTrigger>
          <TabsTrigger value="cursos-populares">Cursos Populares</TabsTrigger>
          <TabsTrigger value="performance">Desempenho</TabsTrigger>
          <TabsTrigger value="gerenciar-cursos">Gerenciar Cursos</TabsTrigger>
          <TabsTrigger value="avaliacoes">Avaliações</TabsTrigger>
        </TabsList>

        {/* Visão Geral */}
        <TabsContent value="overview" className="space-y-6">
          {/* Resumo em Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#00008b]" />
                  Top 5 Alunos - Ranking por Cursos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RankingCursosComponent />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#00008b]" />
                  Cursos Mais Populares
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CursosPopularesComponent limit={3} showHeader={false} />
              </CardContent>
            </Card>
          </div>

          {/* Gráficos existentes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Evolução Mensal */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#00008b]" />
                  Evolução Mensal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="enrollments"
                      stackId="1"
                      stroke="#00008b"
                      fill="#00008b"
                      fillOpacity={0.6}
                      name="Matrículas"
                    />
                    <Area
                      type="monotone"
                      dataKey="completions"
                      stackId="1"
                      stroke="#10B981"
                      fill="#10B981"
                      fillOpacity={0.6}
                      name="Conclusões"
                    />
                    <Area
                      type="monotone"
                      dataKey="employments"
                      stackId="1"
                      stroke="#F59E0B"
                      fill="#F59E0B"
                      fillOpacity={0.6}
                      name="Empregos"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Distribuição de Habilidades */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#00008b]" />
                  Distribuição de Habilidades
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={skillsDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {skillsDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Aba Ranking Completo */}
        <TabsContent value="ranking">
          <RankingCursosComponent />
        </TabsContent>

        {/* Aba Cursos Populares Completo */}
        <TabsContent value="cursos-populares">
          <CursosPopularesComponent limit={10} />
        </TabsContent>

        {/* Desempenho por Área */}
        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Desempenho por Área de Conhecimento</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={areaPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="area" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="students" fill="#00008b" name="Alunos" />
                  <Bar
                    dataKey="employmentRate"
                    fill="#10B981"
                    name="Taxa de Emprego %"
                  />
                  <Bar
                    dataKey="averageGrade"
                    fill="#F59E0B"
                    name="Nota Média"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {areaPerformance.map((area, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{area.area}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Alunos</span>
                    <span className="font-semibold">{area.students}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Taxa de Emprego
                    </span>
                    <Badge className="bg-green-100 text-green-800">
                      {area.employmentRate}%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Nota Média</span>
                    <span className="font-semibold">{area.averageGrade}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Cursos Concluídos
                    </span>
                    <span className="font-semibold">
                      {area.completedCourses}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Empregabilidade */}
        <TabsContent value="employment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Colocações por Empresa</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {jobPlacements.map((placement, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div>
                      <h4 className="font-semibold">{placement.company}</h4>
                      <p className="text-sm text-gray-600">{placement.area}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        {placement.positions} vagas
                      </p>
                      <p className="text-sm text-gray-600">
                        Média: {formatCurrency(placement.averageSalary)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Sucessos do Programa
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">
                      287 alunos empregados em 6 meses
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">
                      Salário médio: {formatCurrency(4800)}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">
                      85% de satisfação das empresas
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm">
                      Tempo médio para emprego: 18 dias
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  Áreas de Melhoria
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-sm">
                      Evasão em cursos básicos: 22%
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">
                      Necessidade de mais mentoring
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm">
                      Expandir parcerias empresariais
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">
                      Melhorar soft skills dos alunos
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Cursos */}
        <TabsContent value="courses" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#00008b]" />
                Taxa de Conclusão por Curso
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {courseCompletion.map((course, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{course.course}</span>
                      <span className="text-sm text-gray-600">
                        {course.completed}/{course.total} ({course.rate}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#00008b] h-2 rounded-full"
                        style={{ width: `${course.rate}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Gerenciar Cursos */}
        <TabsContent value="gerenciar-cursos">
          {universidadeId > 0 && (
            <GerenciarCursos universidadeId={universidadeId} />
          )}
        </TabsContent>

        {/* Avaliações de Portfólio */}
        <TabsContent value="avaliacoes">
          {universidadeId > 0 && (
            <AvaliacaoPortfolio universidadeId={universidadeId} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UniversityDashboard;
