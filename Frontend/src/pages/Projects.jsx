import React from "react";
import { ExpandableCardDemo } from "../components/ExpandableCardDemo";
import { ExpandableCardForMobile } from "../components/ExpandableCardForMobile";

const Projects = () => {
  return (
    <section className="w-full min-h-screen bg-black text-white py-20">

      {/* Desktop & Tablet View */}
      <div className="hidden sm:flex items-center justify-center">
        <ExpandableCardDemo />
      </div>

      {/* Mobile View */}
      <div className="flex sm:hidden items-center justify-center px-4">
        <p className="text-lg text-gray-300">
          <ExpandableCardForMobile /> 
        </p>
      </div>

    </section>
  );
};

export default Projects;
