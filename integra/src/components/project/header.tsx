import React from "react";
import Header from "../header/header";

const HeaderProject = () => {
  const links = [
    { href: "/", label: "Home" },
    { href: "/Project", label: "Project" },
  ];

  return (
    <div>
      <Header links={links} />
    </div>
  );
};

export default HeaderProject;
