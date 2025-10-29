import Curso from "@/components/frontend/curso/curso";
import Header from "@/components/header/header";

export default function CursoFront() {
  const links = [
    { href: "/Frontend/Curso", label: "Cursos" },
    { href: "/Frontend/Ranking", label: "Ranking" },
    { href: "/Frontend/Projetos", label: "Projetos" },
    { href: "/Frontend/Vagas", label: "Vagas" },
  ];
  return (
    <div>
      <Header links={links} showAvatar={true} />
      <div className="flex flex-col items-center justify-center h-screen">
        <Curso />
      </div>
    </div>
  );
}
