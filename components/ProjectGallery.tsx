"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/lib/projects";
import { BeforeAfter } from "./BeforeAfter";

export function ProjectGallery() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const active = projects.find((p) => p.id === activeId) ?? projects[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)] lg:gap-8">
      <BeforeAfter key={active.id} project={active} />
      <div className="min-w-0">
        <ul className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0" aria-label="Choose a surface">
          {projects.map((project) => {
            const selected = project.id === active.id;
            return (
              <li key={project.id} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(project.id)}
                  className={`flex w-40 cursor-pointer flex-col gap-2 border-2 p-2 text-left transition-colors lg:w-full lg:flex-row lg:items-center lg:gap-4 ${
                    selected ? "border-action-500 bg-white/10" : "border-white/15 hover:border-white/50"
                  }`}
                >
                  <span className="relative block h-20 w-full shrink-0 lg:h-16 lg:w-24">
                    <Image src={project.after} alt="" fill sizes="160px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold uppercase leading-tight">{project.title}</span>
                    <span className="block text-xs text-brand-200">{project.category}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 leading-relaxed text-white/80" aria-live="polite">
          {active.note}
        </p>
      </div>
    </div>
  );
}
