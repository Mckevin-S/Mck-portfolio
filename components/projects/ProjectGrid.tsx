import React from "react";
import ProjectCard from "./ProjectCard";
import type { Project } from "../../types/project";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid min-w-0 gap-5 sm:gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <div key={project.slug} className={`min-w-0 ${project.featured ? "md:col-span-2" : ""}`}>
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}
