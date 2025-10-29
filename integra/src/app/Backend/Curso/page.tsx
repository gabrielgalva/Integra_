import Curso from "@/components/backend/Curso/curso";
import Header from "@/components/header/header";

export default function CursoBack() {
  const links = [
    { href: "/Backend/Curso", label: "Cursos" },
    { href: "/Backend/Ranking", label: "Ranking" },
    { href: "/Backend/Projetos", label: "Projetos" },
    { href: "/Backend/Vagas", label: "Vagas" },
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
