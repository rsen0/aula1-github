"use client";

import { Fragment, useState } from "react";
import { RoleFigure } from "@/components/careers/role-figure";
import { CareerForm } from "@/components/forms/career-form";
import { Container } from "@/components/ui/primitives";
import type { ManagedRole } from "@/lib/careers";

export function CareersBoard({ careerRoles }: { careerRoles: readonly ManagedRole[] }) {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState("");
  const [session, setSession] = useState(0);
  if (!careerRoles.length) return <Container className="py-14">No roles are currently available.</Container>;
  const role = careerRoles[index] ?? careerRoles[0];
  const firstBusiness = careerRoles.findIndex(item => item.category === "non-technical");

  function choose(next: number) {
    setIndex(next);
    setPosition(careerRoles[next].title);
  }

  function apply(title: string) {
    setPosition(title);
    setSession((current) => current + 1);
    document.getElementById("application")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function onPositionChange(value: string) {
    setPosition(value);
    const next = careerRoles.findIndex((item) => item.title === value);
    if (next >= 0) setIndex(next);
  }

  return (
    <>
      <Container className="py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[40rem]">
            <h2 className="h-section">Choose an area</h2>
            <p className="mt-3 text-[15.5px] leading-7 text-body">
              Select a role to explore the work and experience we look for.
            </p>
          </div>
          <p className="font-mono text-[12px] text-muted">
            {String(index + 1).padStart(2, "0")} / {String(careerRoles.length).padStart(2, "0")}
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {careerRoles.map((item, itemIndex) => {
            const active = itemIndex === index;
            const heading = itemIndex === firstBusiness ? "Non-technical roles"
              : itemIndex === 0 ? "Technical roles" : null;
            return (
              <Fragment key={item.title}>
                {heading && <h3 className="col-span-full mt-3 text-xl text-ink">{heading}</h3>}
              <button
                type="button"
                aria-pressed={active}
                onClick={() => choose(itemIndex)}
                className={`rounded-xl border px-4 py-3 text-left transition-colors duration-300 ${
                  active ? "border-accent bg-sand" : "border-line bg-paper hover:border-accent/40"
                }`}
              >
                <span className="font-mono text-[11px] text-muted">{String(itemIndex + 1).padStart(2, "0")}</span>
                <span className="mt-1 block text-[15px] text-ink">{item.title}</span>
                <span className="mt-1 block text-[13px] leading-5 text-body">{item.summary}</span>
              </button>
              </Fragment>
            );
          })}
        </div>

        <article key={role.title} className="role-panel mt-6 grid items-stretch gap-6 border border-line bg-paper p-4 sm:p-6 lg:grid-cols-2">
          <RoleFigure figure={role.figure} label={role.summary} />
          <div className="flex flex-col">
            <p className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">Area of interest</p>
            <h3 className="mt-2 text-[1.7rem] leading-tight text-ink">{role.title}</h3>
            <p className="mt-3 text-[16px] leading-7 text-body">{role.summary}</p>
            <p className="mt-3 whitespace-pre-line leading-7 text-body">{role.work}</p>
            <ol className="mt-5 border-t border-line">
              {role.focus.map((item, itemIndex) => (
                <li key={itemIndex} className="grid grid-cols-[2.2rem_1fr] gap-3 border-b border-line py-3">
                  <span className="font-mono text-[12px] text-muted">{String(itemIndex + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] leading-6 text-ink">{item}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[14.5px] leading-6 text-body">
              <span className="text-ink">Fits if. </span>
              {role.background}
            </p>
            <div className="mt-auto pt-6">
              <button
                type="button"
                className="otl-btn otl-btn-light otl-btn-primary inline-flex px-4 py-2.5 text-[14px]"
                onClick={() => apply(role.title)}
              >
                Apply for this area
                <span className="otl-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </div>
        </article>
      </Container>

      <section id="application" className="scroll-mt-24 border-t border-line bg-paper">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-section">Application</h2>
            <p className="lede mt-4">
              {position
                ? `The form is set to ${position}. Change it if you meant a different area.`
                : "Choose an area above, or select one in the form."}{" "}
              PDF, DOC, and DOCX, up to 4 MB. The file stays in a private bucket.
            </p>
          </div>
          <div className="lg:col-span-8">
            <CareerForm positions={careerRoles.map(item => item.title)} position={position} onPositionChange={onPositionChange} session={session} />
          </div>
        </Container>
      </section>
    </>
  );
}
