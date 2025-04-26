import VagasFront from "@/components/frontend/vagas/vagas";
import Header from "@/components/header/header";

export default function Vagas() {
  const links = [
    { href: "/Frontend/Curso", label: "Cursos" },
    { href: "/Frontend/Vagas", label: "Vagas" },
    { href: "/Frontend/Projetos", label: "Projetos" },
  ];
  return (
    <div>
      <Header links={links} showAvatar={true} />
      <div className="flex flex-col items-center justify-center h-screen">
        <VagasFront />
      </div>
    </div>
  );
}
