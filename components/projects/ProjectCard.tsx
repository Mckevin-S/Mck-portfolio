"use client";

import React from "react";
import Image from "next/image";
import ArchitectureDiagram from "./ArchitectureDiagram";
import { ArrowUpRightIcon } from "../ui/icons";
import { useLang } from "../../lib/language-context";
import type { Project } from "../../types/project";

const linkClass =
  "group inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline";

export default function ProjectCard({ project }: { project: Project }) {
  const { dict } = useLang();
  const featured = project.featured;

  return (
    <article
      className={`card grid h-full w-full min-w-0 overflow-hidden transition-colors duration-300 hover:border-primary/50 ${
        featured ? "lg:grid-cols-2" : "grid-rows-[auto_1fr]"
      }`}
    >
      <div
        className={`relative border-b border-line bg-surface-raised/50 ${
          featured ? "min-h-56 lg:border-b-0 lg:border-r" : "h-48"
        }`}
      >
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={featured ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 768px) 580px, 100vw"}
            className="object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 p-4">
            <ArchitectureDiagram columns={project.architecture} label={dict.projects.architecture} />
          </div>
        )}
      </div>

      <div className={`flex min-w-0 flex-col p-5 sm:p-6 ${featured ? "lg:p-8" : ""}`}>
        <p className="font-mono text-xs text-muted">
          {dict.projects.categories[project.category]}
        </p>
        <h3
          className={`mt-2 break-words font-display font-bold tracking-tight text-text ${
            featured ? "text-2xl md:text-3xl" : "text-xl"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-text/80">{project.subtitle}</p>
        <p className={`mt-4 leading-relaxed text-muted ${featured ? "text-base" : "text-sm"}`}>
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5 text-sm leading-relaxed text-text/90">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span className="min-w-0 break-words">{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mb-6 mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-line bg-surface-raised px-2.5 py-1 font-mono text-xs text-muted dark:text-text/80"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-6 border-t border-line pt-4">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {dict.projects.demo}
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}
          {project.source && (
            <a
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${dict.projects.source} : ${project.title}`}
              className={linkClass}
            >
              {dict.projects.source}
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
