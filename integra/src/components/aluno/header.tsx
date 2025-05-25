import React from "react";
import Header from "../header/header";

const HeaderEmpresa = () => {
  const links = [
    { href: "/Aluno", label: "Aluno" },
    { href: "/Empresa", label: "Empresa" },
  ];

  return (
    <div>
      <Header links={links} />
    </div>
  );
};

export default HeaderEmpresa;
