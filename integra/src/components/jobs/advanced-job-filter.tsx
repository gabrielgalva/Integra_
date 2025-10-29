"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  Filter,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Job {
  id: string;
  title: string;
  company: string;
  area: "Frontend" | "Backend" | "Database" | "Fullstack";
  level: "Júnior" | "Pleno" | "Sênior";
  location: string;
  contractType: "CLT" | "PJ" | "Estágio" | "Freelance";
  salary: {
    min: number;
    max: number;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: Date;
  applicationDeadline: Date;
  remote: boolean;
  hybrid: boolean;
  matchPercentage: number;
}

interface FilterState {
  search: string;
  area: string[];
  level: string[];
  location: string;
  contractType: string[];
  salaryRange: [number, number];
  remote: boolean;
  hybrid: boolean;
  onSite: boolean;
}

const AdvancedJobFilter: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    area: [],
    level: [],
    location: "",
    contractType: [],
    salaryRange: [0, 15000],
    remote: false,
    hybrid: false,
    onSite: false,
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const mockJobs: Job[] = useMemo(
    () => [
      {
        id: "1",
        title: "Desenvolvedor React Júnior",
        company: "TechCorp",
        area: "Frontend",
        level: "Júnior",
        location: "São Paulo, SP",
        contractType: "CLT",
        salary: { min: 3000, max: 5000 },
        description:
          "Desenvolvimento de interfaces modernas com React e TypeScript",
        requirements: ["React", "JavaScript", "TypeScript", "CSS"],
        benefits: ["Vale alimentação", "Plano de saúde", "Home office"],
        postedDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
        applicationDeadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
        remote: true,
        hybrid: false,
        matchPercentage: 95,
      },
      {
        id: "2",
        title: "Backend Developer Pleno",
        company: "InnovaSoft",
        area: "Backend",
        level: "Pleno",
        location: "Rio de Janeiro, RJ",
        contractType: "PJ",
        salary: { min: 6000, max: 9000 },
        description: "Desenvolvimento de APIs e microserviços",
        requirements: ["Node.js", "Python", "Docker", "AWS"],
        benefits: ["Flexibilidade de horário", "Equipamentos"],
        postedDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
        applicationDeadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10),
        remote: false,
        hybrid: true,
        matchPercentage: 88,
      },
      {
        id: "3",
        title: "DBA Sênior",
        company: "DataSolutions",
        area: "Database",
        level: "Sênior",
        location: "Belo Horizonte, MG",
        contractType: "CLT",
        salary: { min: 8000, max: 12000 },
        description: "Administração e otimização de bancos de dados",
        requirements: ["MySQL", "PostgreSQL", "MongoDB", "Performance Tuning"],
        benefits: ["Plano de saúde", "Participação nos lucros"],
        postedDate: new Date(Date.now() - 1000 * 60 * 60 * 12),
        applicationDeadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
        remote: true,
        hybrid: true,
        matchPercentage: 82,
      },
      {
        id: "4",
        title: "Estágio em Desenvolvimento",
        company: "StartupTech",
        area: "Fullstack",
        level: "Júnior",
        location: "Remote",
        contractType: "Estágio",
        salary: { min: 1200, max: 1800 },
        description: "Oportunidade para aprender desenvolvimento full-stack",
        requirements: ["JavaScript", "HTML", "CSS", "Git"],
        benefits: ["Mentoria", "Certificado"],
        postedDate: new Date(Date.now() - 1000 * 60 * 60 * 6),
        applicationDeadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3),
        remote: true,
        hybrid: false,
        matchPercentage: 75,
      },
    ],
    []
  );

  useEffect(() => {
    setJobs(mockJobs);
    setFilteredJobs(mockJobs);
  }, [mockJobs]);

  const applyFilters = useCallback(() => {
    const filtered = jobs.filter((job) => {
      // Filtro de busca
      if (
        filters.search &&
        !job.title.toLowerCase().includes(filters.search.toLowerCase()) &&
        !job.company.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }

      // Filtro de área
      if (filters.area.length > 0 && !filters.area.includes(job.area)) {
        return false;
      }

      // Filtro de nível
      if (filters.level.length > 0 && !filters.level.includes(job.level)) {
        return false;
      }

      // Filtro de localização
      if (
        filters.location &&
        !job.location.toLowerCase().includes(filters.location.toLowerCase())
      ) {
        return false;
      }

      // Filtro de tipo de contrato
      if (
        filters.contractType.length > 0 &&
        !filters.contractType.includes(job.contractType)
      ) {
        return false;
      }

      // Filtro de salário
      if (
        job.salary.max < filters.salaryRange[0] ||
        job.salary.min > filters.salaryRange[1]
      ) {
        return false;
      }

      // Filtro de modalidade de trabalho
      if (filters.remote && !job.remote) return false;
      if (filters.hybrid && !job.hybrid) return false;
      if (filters.onSite && (job.remote || job.hybrid)) return false;

      return true;
    });

    // Ordenar por compatibilidade
    filtered.sort((a, b) => b.matchPercentage - a.matchPercentage);
    setFilteredJobs(filtered);
  }, [filters, jobs]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters, filters, jobs]);

  const updateFilter = (key: keyof FilterState, value: unknown) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleArrayFilter = (
    key: "area" | "level" | "contractType",
    value: string
  ) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((item) => item !== value)
        : [...prev[key], value],
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      area: [],
      level: [],
      location: "",
      contractType: [],
      salaryRange: [0, 15000],
      remote: false,
      hybrid: false,
      onSite: false,
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.search) count++;
    if (filters.area.length > 0) count++;
    if (filters.level.length > 0) count++;
    if (filters.location) count++;
    if (filters.contractType.length > 0) count++;
    if (filters.salaryRange[0] > 0 || filters.salaryRange[1] < 15000) count++;
    if (filters.remote || filters.hybrid || filters.onSite) count++;
    return count;
  };

  const formatSalary = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("pt-BR").format(date);
  };

  const getWorkModeLabel = (job: Job) => {
    if (job.remote) return "Remoto";
    if (job.hybrid) return "Híbrido";
    return "Presencial";
  };

  return (
    <div className="space-y-6">
      {/* Header com busca e filtros */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#00008b]">
            <Briefcase className="w-5 h-5" />
            Buscar Vagas
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar por cargo ou empresa..."
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
                className="pl-10"
              />
            </div>

            <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="relative">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtros
                  {getActiveFiltersCount() > 0 && (
                    <Badge className="absolute -top-2 -right-2 px-1 min-w-[1.2rem] h-5 bg-[#00008b]">
                      {getActiveFiltersCount()}
                    </Badge>
                  )}
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Filtros Avançados</DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Área */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Área
                    </label>
                    <div className="space-y-2">
                      {["Frontend", "Backend", "Database", "Fullstack"].map(
                        (area) => (
                          <div
                            key={area}
                            className="flex items-center space-x-2"
                          >
                            <Checkbox
                              id={area}
                              checked={filters.area.includes(area)}
                              onCheckedChange={() =>
                                toggleArrayFilter("area", area)
                              }
                            />
                            <label htmlFor={area} className="text-sm">
                              {area}
                            </label>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Nível */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Nível
                    </label>
                    <div className="space-y-2">
                      {["Júnior", "Pleno", "Sênior"].map((level) => (
                        <div
                          key={level}
                          className="flex items-center space-x-2"
                        >
                          <Checkbox
                            id={level}
                            checked={filters.level.includes(level)}
                            onCheckedChange={() =>
                              toggleArrayFilter("level", level)
                            }
                          />
                          <label htmlFor={level} className="text-sm">
                            {level}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Localização */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Localização
                    </label>
                    <Input
                      placeholder="Cidade, Estado..."
                      value={filters.location}
                      onChange={(e) => updateFilter("location", e.target.value)}
                    />
                  </div>

                  {/* Tipo de Contrato */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Tipo de Contrato
                    </label>
                    <div className="space-y-2">
                      {["CLT", "PJ", "Estágio", "Freelance"].map((type) => (
                        <div key={type} className="flex items-center space-x-2">
                          <Checkbox
                            id={type}
                            checked={filters.contractType.includes(type)}
                            onCheckedChange={() =>
                              toggleArrayFilter("contractType", type)
                            }
                          />
                          <label htmlFor={type} className="text-sm">
                            {type}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Faixa Salarial */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Faixa Salarial: {formatSalary(filters.salaryRange[0])} -{" "}
                      {formatSalary(filters.salaryRange[1])}
                    </label>
                    <Slider
                      value={filters.salaryRange}
                      onValueChange={(value) =>
                        updateFilter("salaryRange", value)
                      }
                      max={15000}
                      min={0}
                      step={500}
                      className="w-full"
                    />
                  </div>

                  {/* Modalidade de Trabalho */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Modalidade
                    </label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="remote"
                          checked={filters.remote}
                          onCheckedChange={(checked) =>
                            updateFilter("remote", checked)
                          }
                        />
                        <label htmlFor="remote" className="text-sm">
                          Remoto
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="hybrid"
                          checked={filters.hybrid}
                          onCheckedChange={(checked) =>
                            updateFilter("hybrid", checked)
                          }
                        />
                        <label htmlFor="hybrid" className="text-sm">
                          Híbrido
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="onSite"
                          checked={filters.onSite}
                          onCheckedChange={(checked) =>
                            updateFilter("onSite", checked)
                          }
                        />
                        <label htmlFor="onSite" className="text-sm">
                          Presencial
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={clearFilters}
                      className="flex-1"
                    >
                      Limpar
                    </Button>
                    <Button
                      onClick={() => setIsFilterOpen(false)}
                      className="flex-1 bg-[#00008b]"
                    >
                      Aplicar
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Resultados */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          {filteredJobs.length} vaga(s) encontrada(s)
          {getActiveFiltersCount() > 0 && (
            <span className="ml-2">
              • {getActiveFiltersCount()} filtro(s) ativo(s)
            </span>
          )}
        </p>
        {getActiveFiltersCount() > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="w-4 h-4 mr-1" />
            Limpar filtros
          </Button>
        )}
      </div>

      {/* Lista de Vagas */}
      <div className="space-y-4">
        {filteredJobs.map((job) => (
          <Card
            key={job.id}
            className="hover:shadow-lg transition-shadow border-l-4 border-l-[#00008b]"
          >
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-[#00008b] mb-1">
                    {job.title}
                  </h3>
                  <p className="text-gray-600 font-medium">{job.company}</p>
                </div>
                <Badge className="bg-green-100 text-green-800">
                  {job.matchPercentage}% match
                </Badge>
              </div>

              <p className="text-gray-700 mb-4 line-clamp-2">
                {job.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>
                <div className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  {job.level}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {getWorkModeLabel(job)}
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  {formatSalary(job.salary.min)} -{" "}
                  {formatSalary(job.salary.max)}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.requirements.slice(0, 4).map((req, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs">
                    {req}
                  </Badge>
                ))}
                {job.requirements.length > 4 && (
                  <Badge variant="secondary" className="text-xs">
                    +{job.requirements.length - 4} mais
                  </Badge>
                )}
              </div>

              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  Publicado em {formatDate(job.postedDate)} • Prazo:{" "}
                  {formatDate(job.applicationDeadline)}
                </div>
                <Button className="bg-[#00008b] hover:bg-blue-700">
                  Candidatar-se
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredJobs.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhuma vaga encontrada
              </h3>
              <p className="text-gray-500 mb-4">
                Tente ajustar os filtros ou termos de busca
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Limpar todos os filtros
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AdvancedJobFilter;
