import Curso from "@/components/frontend/curso/curso";
import Header from "@/components/header/header";

export default function CursoFront() {
  const links = [
    { href: "/Frontend/Curso", label: "Cursos" },
    { href: "/Frontend/Vagas", label: "Vagas" },
    { href: "/Frontend/Projetos", label: "Projetos" },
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
