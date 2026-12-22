"use client";

import React from "react";
import { education } from "../../data/education";
import { useLang } from "../../lib/language-context";

export default function Education() {
  const { lang, dict } = useLang();

  return (
    <div className="mt-14 sm:mt-16 md:mt-20">
      <h3 className="mb-6 font-display text-xl font-bold tracking-tight text-text sm:text-2xl">
        {dict.education.title}
      </h3>
      <div className="grid gap-4 md:grid-cols-3">
        {education[lang].map((item) => (
          <article key={item.degree} className="card flex min-w-0 flex-col p-5 md:p-6">
            <p className="font-mono text-xs text-primary">{item.period}</p>
            <h4 className="mt-3 font-display text-base font-semibold leading-snug text-text">
              {item.degree}
            </h4>
            <p className="mt-1 text-sm font-medium text-text/80">{item.school}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
