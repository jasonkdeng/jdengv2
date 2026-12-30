"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

type VisualProps = {
  src: string;
  alt: string;
  ratio: string;
  priority: boolean;
  video?: string;
};

export function ProjectVisual({ src, alt, ratio, priority, video }: VisualProps) {
  function inspect(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" ||
        !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const el = event.currentTarget;
    const bounds = el.getBoundingClientRect();
    el.style.setProperty("--x", (event.clientX - bounds.left) + "px");
    el.style.setProperty("--y", (event.clientY - bounds.top) + "px");
    el.setAttribute("data-inspecting", "");
    el.querySelector("video")?.play().catch(() => {
      // Leave the still visible if the browser blocks playback.
    });
  }

  function rest(event: PointerEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    if (!el.hasAttribute("data-inspecting")) return;
    el.removeAttribute("data-inspecting");
    el.querySelector("video")?.pause();
  }

  return (
    <div
      className="project-visual"
      style={{ aspectRatio: ratio }}
      onPointerEnter={inspect}
      onPointerLeave={rest}
      onPointerCancel={rest}
    >
      <Image src={src} alt={alt} fill priority={priority} quality={82}
        sizes="(max-width: 960px) 100vw, (max-width: 1200px) 58vw, 660px" />
      {video && (
        <video
          src={video}
          muted loop playsInline preload="none" aria-hidden="true"
          onPlaying={(event) => event.currentTarget.classList.add("ready")}
          onTransitionEnd={({ currentTarget }) => {
            if (currentTarget.paused) {
              currentTarget.classList.remove("ready");
              currentTarget.currentTime = 0;
            }
          }}
        />
      )}
    </div>
  );
}
