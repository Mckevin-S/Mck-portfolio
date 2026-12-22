"use client";

import React from "react";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import { profile } from "../../data/profile";
import { useLang } from "../../lib/language-context";

export default function About() {
  const { lang, dict } = useLang();
  const data = profile[lang];
  const experienceStat = data.stats[0];

  return (
    <section id="about" className="relative z-10 scroll-mt-24 py-14 sm:py-16 md:py-24">
      <Container>
        <SectionTitle
          index="05"
          label={dict.about.label}
          title={dict.about.title}
        />

        <div className="grid min-w-0 gap-5 sm:gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <div className="card relative min-w-0 overflow-hidden p-5 sm:p-8 md:p-10">
            <div className="relative">
              <p className="mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-primary/20 bg-background/60 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-primary sm:rounded-full sm:tracking-[0.16em]">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {data.role} <span className="text-muted">/</span> {data.location}
              </p>
              <p className="max-w-3xl break-words text-base leading-relaxed text-muted md:text-lg">
                {data.bio}
              </p>

              <div className="mt-8 rounded-r-xl border-l-2 border-primary bg-surface-raised/50 py-4 pl-5 pr-4 md:mt-10 md:pl-6">
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-primary">
                  {dict.about.approachTitle}
                </p>
                <p className="text-sm leading-relaxed text-muted md:text-base">
                  {dict.about.extra}
                </p>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            {experienceStat && (
              <div className="card relative flex flex-1 flex-col justify-between overflow-hidden p-6 sm:p-8">
                <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  {experienceStat.label}
                </p>
                <p className="relative mt-8 font-display text-4xl font-bold tracking-tight text-text md:text-5xl">
                  {experienceStat.value}
                </p>
              </div>
            )}
            <div className="card p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {dict.about.scopeLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {dict.about.scopeText}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 md:mt-16">
          <div className="mb-5 flex items-center gap-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {dict.about.principlesTitle}
            </h3>
            <span className="h-px flex-1 bg-line" />
          </div>
          <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
            {dict.about.principles.map((principle, index) => (
              <article
                key={principle.title}
                className="card card-hover group relative overflow-hidden p-5 md:p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 font-mono text-xs font-semibold text-primary">
                  0{index + 1}
                </span>
                <h4 className="mt-4 font-display text-lg font-semibold text-text">
                  {principle.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {principle.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
