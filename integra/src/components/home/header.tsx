import React from "react";
import Header from "../header/header";

const HeaderHome = () => {
  const links = [
    { href: "/", label: "Inicio" },
    { href: "/Project", label: "Projeto" },
  ];

  return (
    <div>
      <Header links={links} />
    </div>
  );
};

export default HeaderHome;
