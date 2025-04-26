import VagasBack from "@/components/backend/Vagas/vagas";
import Header from "@/components/header/header";

export default function Vagas() {
  const links = [
    { href: "/Backend/Curso", label: "Cursos" },
    { href: "/Backend/Vagas", label: "Vagas" },
    { href: "/Backend/Projetos", label: "Projetos" },
  ];
  return (
    <div>
      <Header links={links}  showAvatar={true} />
      <div className="flex flex-col items-center justify-center h-screen">
        <VagasBack />
      </div>
    </div>
  );
}
