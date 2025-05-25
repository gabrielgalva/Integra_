import React from "react";

const ContentLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex">
      <div className=" bg-white shadow-xl rounded-b-2xl">{children}</div>
    </div>
  );
};

export default ContentLayout;
