"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";

type VisualProps = {
  src: string;
  alt: string;
  ratio: string;
  priority: boolean;
  video?: string;
};

export function ProjectVisual({ src, alt, ratio, priority, video }: VisualProps) {
  const frame = useRef(0);
  const point = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function inspect(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" ||
        !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const el = event.currentTarget;
    const p = point.current;
    p.targetX = event.nativeEvent.offsetX;
    p.targetY = event.nativeEvent.offsetY;
    if (!el.hasAttribute("data-inspecting")) {
      p.x = p.targetX;
      p.y = p.targetY;
      el.setAttribute("data-inspecting", "");
      el.querySelector("video")?.play().catch(() => {
        // Leave the still visible if the browser blocks playback.
      });
    }

    function follow() {
      p.x += (p.targetX - p.x) * 0.22;
      p.y += (p.targetY - p.y) * 0.22;
      el.style.setProperty("--x", p.x + "px");
      el.style.setProperty("--y", p.y + "px");
      frame.current = Math.hypot(p.targetX - p.x, p.targetY - p.y) > 0.2
        ? requestAnimationFrame(follow) : 0;
    }
    if (!frame.current) follow();
  }

  function rest(event: PointerEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    if (!el.hasAttribute("data-inspecting")) return;
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    el.removeAttribute("data-inspecting");
    el.querySelector("video")?.pause();
  }

  return (
    <div
      className="project-visual"
      style={{ aspectRatio: ratio }}
      onPointerEnter={inspect}
      onPointerMove={inspect}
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
