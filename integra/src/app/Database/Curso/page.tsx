import Curso from "@/components/database/Curso/curso";
import Header from "@/components/header/header";

export default function CursoDB() {
  const links = [
    { href: "/Database/Curso", label: "Cursos" },
    { href: "/Database/Vagas", label: "Vagas" },
    { href: "/Database/Projetos", label: "Projetos" },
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
