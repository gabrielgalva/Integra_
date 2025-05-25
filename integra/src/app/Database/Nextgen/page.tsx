"use client";

import Header from "@/components/header/header";
import SubHeader from "@/components/header/subheader-next";
import NextgenContent from "@/components/ui/nextgen";

export default function Nextgen() {
  const links = [{ href: "/Database/Projetos", label: "NextGen" }];

  return (
    <div>
      <Header links={links} showAvatar={true} />
      <SubHeader />
      <NextgenContent />
    </div>
  );
}
