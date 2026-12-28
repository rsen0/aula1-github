"use client";

import { Fragment, useRef, useState } from "react";
import { ArrowDown, Check } from "lucide-react";
import { RoleFigure } from "@/components/careers/role-figure";
import { CareerForm } from "@/components/forms/career-form";
import { Container } from "@/components/ui/primitives";
import type { ManagedRole } from "@/lib/careers";

export function CareersBoard({ careerRoles }: { careerRoles: readonly ManagedRole[] }) {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState("");
  const [session, setSession] = useState(0);
  const description = useRef<HTMLElement>(null);
  const selectedButton = useRef<HTMLButtonElement>(null);
  if (!careerRoles.length) return <Container className="py-14">No roles are currently available.</Container>;
  const role = careerRoles[index] ?? careerRoles[0];
  const firstBusiness = careerRoles.findIndex(item => item.category === "non-technical");

  function choose(next: number) {
    setIndex(next);
    setPosition(careerRoles[next].title);
    requestAnimationFrame(() => {
      description.current?.focus({ preventScroll: true });
      description.current?.scrollIntoView({ block: "start" });
    });
  }

  function apply(title: string) {
    setPosition(title);
    setSession((current) => current + 1);
    document.getElementById("application")?.scrollIntoView({ block: "start" });
  }

  function onPositionChange(value: string) {
    setPosition(value);
    const next = careerRoles.findIndex((item) => item.title === value);
    if (next >= 0) setIndex(next);
  }

  return (
    <>
      <Container className="py-14">
        <h2 className="h-section">Explore roles</h2>
        <p className="mt-3 text-base leading-7 text-body">
          Select a role to see its responsibilities and recommended experience.
        </p>

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {careerRoles.map((item, itemIndex) => {
            const active = itemIndex === index;
            const heading = itemIndex === firstBusiness ? "Non-technical roles"
              : itemIndex === 0 ? "Technical roles" : null;
            return (
              <Fragment key={item.title}>
                {heading && (
                  <h3 className="col-span-full mt-7 mb-1 flex items-center gap-4 text-lg font-medium text-ink first:mt-0">
                    {heading}
                    <span className="h-px flex-1 bg-line" aria-hidden />
                  </h3>
                )}
              <button
                type="button"
                ref={active ? selectedButton : null}
                aria-controls="role-description"
                aria-pressed={active}
                onClick={() => choose(itemIndex)}
                className={`group flex items-start gap-4 rounded-xl border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-5 ${
                  active ? "border-accent bg-sand-2" : "border-line bg-paper hover:border-accent/60 hover:bg-sand"
                }`}
              >
                <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                  <span className="block text-base leading-snug font-medium text-ink">{item.title}</span>
                  <span className="mt-1.5 block text-sm leading-6 text-body">{item.summary}</span>
                </span>
                <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-full ${
                  active ? "bg-accent text-navy" : "border border-line-strong text-accent group-hover:border-accent"
                }`}>
                  {active ? <Check size={17} /> : <ArrowDown size={16} />}
                </span>
              </button>
              </Fragment>
            );
          })}
        </div>

        <article key={role.title} ref={description} id="role-description" tabIndex={-1}
          aria-labelledby="role-title" style={{ scrollMarginTop: "calc(var(--header-offset) + 1rem)" }}
          className="role-panel mt-6 grid items-stretch gap-6 border border-line bg-paper p-4 sm:p-6 lg:grid-cols-2">
          <RoleFigure figure={role.figure} label={role.summary} />
          <div className="order-first flex flex-col lg:order-none">
            <button type="button" className="self-start text-sm text-accent hover:underline"
              onClick={() => {
                selectedButton.current?.focus({ preventScroll: true });
                selectedButton.current?.scrollIntoView({ block: "center" });
              }}>
              ↑ Back to roles
            </button>
            <h3 id="role-title" className="mt-2 text-[1.7rem] leading-tight text-ink">{role.title}</h3>
            <p className="mt-3 text-[16px] leading-7 text-body">{role.summary}</p>
            <p className="mt-3 whitespace-pre-line leading-7 text-body">{role.work}</p>
            <ul className="mt-5 border-t border-line">
              {role.focus.map((item, itemIndex) => (
                <li key={itemIndex} className="border-b border-line py-3">
                  <span className="text-[15px] leading-6 text-ink">{item}</span>
                </li>
              ))}
            </ul>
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
