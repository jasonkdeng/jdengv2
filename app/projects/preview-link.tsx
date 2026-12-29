"use client";

import Link from "next/link";

export function PreviewLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="project-card"
      onPointerEnter={(event) => {
        if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const video = event.currentTarget.querySelector("video");
        video?.play().then(() => {
          if (!video.paused) video.classList.add("playing");
        }).catch(() => {
          // Keep the still visible if playback is blocked or interrupted.
        });
      }}
      onPointerLeave={(event) => {
        const video = event.currentTarget.querySelector("video");
        if (!video) return;
        video.classList.remove("playing");
        video.pause();
        video.currentTime = 0;
      }}
    >
      {children}
    </Link>
  );
}
