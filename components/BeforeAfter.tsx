"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function BeforeAfter({ project, sizes = "(min-width: 1024px) 66vw, 100vw" }: { project: Project; sizes?: string }) {
  const [position, setPosition] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <figure>
      <div
        ref={box}
        className="relative aspect-[3/2] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden bg-navy-800"
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          move(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && move(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <Image src={project.after} alt={`After: ${project.alt}, clean`} fill sizes={sizes} className="object-cover" draggable={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image
            src={project.before}
            alt={`Before: ${project.alt}, soiled`}
            fill
            sizes={sizes}
            className="object-cover"
            draggable={false}
          />
        </div>

        <span className="pointer-events-none absolute left-3 top-3 bg-navy-950/85 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 bg-action-500 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-navy-950">
          After
        </span>

        {/* Keyboard and screen reader control; pointer input is handled by the container. */}
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after: ${project.title}`}
          aria-valuetext={`${Math.round(position)}% before`}
          className="peer sr-only"
        />
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white peer-focus-visible:w-1.5 peer-focus-visible:bg-action-500"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-navy-900 shadow-lg">
            <ChevronsLeftRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </div>
      {!project.real && (
        <figcaption className="mt-2 text-xs opacity-75">
          Illustration using a stock photo with simulated soiling. Not a Johnson&rsquo;s Pressure Washing project.
        </figcaption>
      )}
    </figure>
  );
}
