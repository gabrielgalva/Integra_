"use client";

import React from "react";

interface SubHeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabs: { key: string; label: string }[];
}

const SubHeader: React.FC<SubHeaderProps> = ({
  activeTab,
  setActiveTab,
  tabs,
}) => {
  return (
    <div className="bg-[#00008b] px-6 h-12 flex justify-end items-center gap-6 mt-6">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => setActiveTab(tab.key)}
          className={`text-white text-sm pb-1 transition-all duration-200 ${
            activeTab === tab.key
              ? "border-b-2 border-white"
              : "hover:border-b-2 hover:border-gray-300"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default SubHeader;
