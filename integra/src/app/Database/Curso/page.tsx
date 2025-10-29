import Curso from "@/components/database/Curso/curso";
import Header from "@/components/header/header";

export default function CursoDB() {
  const links = [
    { href: "/Database/Curso", label: "Cursos" },
    { href: "/Database/Ranking", label: "Ranking" },
    { href: "/Database/Projetos", label: "Projetos" },
    { href: "/Database/Vagas", label: "Vagas" },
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
