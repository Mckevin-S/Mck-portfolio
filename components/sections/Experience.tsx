"use client";

import React from "react";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Education from "./Education";
import { experience } from "../../data/experience";
import { useLang } from "../../lib/language-context";

export default function Experience() {
  const { lang, dict } = useLang();

  return (
    <section id="experience" className="relative z-10 scroll-mt-24 py-14 sm:py-16 md:py-24">
      <Container>
        <SectionTitle
          index="03"
          label={dict.experience.label}
          title={dict.experience.title}
        />

        <ol className="border-t border-line">
          {experience[lang].map((item) => (
            <li
              key={`${item.company}-${item.period}`}
              className="grid min-w-0 gap-2 border-b border-line py-7 md:grid-cols-[230px_1fr] md:gap-8 md:py-8"
            >
              <p className="font-mono text-xs leading-relaxed text-muted md:pt-1.5">
                {item.period}
              </p>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold leading-snug text-text md:text-xl">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-text/80">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {item.company}
                    </a>
                  ) : (
                    item.company
                  )}
                </p>
                <ul className="mt-3 max-w-3xl space-y-1.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex min-w-0 items-start gap-2.5 text-sm leading-relaxed text-muted md:text-base"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong md:mt-2.5" />
                      <span className="min-w-0 break-words">{point}</span>
                    </li>
                  ))}
                </ul>
                {item.technologies && (
                  <p className="mt-3 font-mono text-xs leading-relaxed text-muted">
                    {item.technologies.join(" · ")}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <Education />
      </Container>
    </section>
  );
}
