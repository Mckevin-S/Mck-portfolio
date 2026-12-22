"use client";

import React from "react";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import { skillGroups } from "../../data/skills";
import { useLang } from "../../lib/language-context";

export default function Skills() {
  const { lang, dict } = useLang();

  return (
    <section id="skills" className="relative z-10 scroll-mt-24 py-14 sm:py-16 md:py-24">
      <Container>
        <SectionTitle
          index="04"
          label={dict.skills.label}
          title={dict.skills.title}
        />

        <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {skillGroups[lang].map((group) => (
            <article key={group.label} className="card min-w-0 p-5 sm:p-6">
              <h3 className="break-words font-display text-base font-semibold leading-snug text-text">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-surface-raised px-3 py-1.5 font-mono text-xs text-text/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
