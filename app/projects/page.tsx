import Link from "next/link";
import Image from "next/image";
import { PreviewLink } from "./preview-link";

type ProjectCard = {
  title: string;
  description: string;
  year?: string;
  imageSrc: string;
  imageAlt: string;
  imageAspectRatio?: string;
  videoSrc?: string;
  href?: string;
};

const SHIMMER_SVG = `
<svg width="32" height="18" viewBox="0 0 32 18" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop stop-color="#1a1d1f" offset="0%" />
      <stop stop-color="#242a2e" offset="50%" />
      <stop stop-color="#1a1d1f" offset="100%" />
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="32" height="18" fill="url(#g)" />
</svg>
`;

const shimmerDataUrl = `data:image/svg+xml;base64,${Buffer.from(SHIMMER_SVG).toString("base64")}`;

const projects: ProjectCard[] = [
  {
    title: "Edex",
    description: "A platform for filesystem-native retrieval for agents.",
    year: "2026",
    imageSrc: "/EdexMockup.webp",
    imageAlt: "Edex platform preview",
    href: "https://tryedex.com",
  },
  {
    title: "Waturbine",
    description: "Web Dev lead, Controls and Mechanical Team Member.",
    year: "2025-Present",
    imageSrc: "/WaturbineMockup2.png",
    imageAlt: "Waturbine Website Preview",
    href: "https://waturbine.ca",
  },
  {
    title: "GrassrootsKW",
    description: "Platform for Environmental Event Outreach and Community Building.",
    year: "2025-Present",
    imageSrc: "/GrassrootsMockup.png",
    imageAlt: "Grassroots project preview",
    href: "https://grassrootskw.org",
  },
  {
    title: "Agely",
    description: "Web Navigation for the unfamiliar. 1st Place @ Spurhacks",
    year: "2025",
    imageSrc: "/Agely1.png",
    imageAlt: "Agely Preview",
    href: "https://devpost.com/software/agely",
  },
  {
    title: "The Question of Congestion",
    description: "A deep RNN data analysis of Congestion Patterns in Downtown Toronto.",
    year: "2025",
    imageSrc: "/Industry4.png",
    imageAlt: "The Question of Congestion Preview",
  },
  {
    title: "LDO Regulator PCB",
    href: "/projects/ldo-regulator",
    description: "A circuit board for low-dropout voltage regulation.",
    imageSrc: "/ldo-converter.png",
    imageAlt: "Angled view of the low-dropout regulator board",
    imageAspectRatio: "919 / 515",
  },
  {
    title: "Buck Converter PCB",
    href: "/projects/buck-converter",
    description: "A circuit board for stepping down DC voltage.",
    imageSrc: "/buck-converter.png",
    imageAlt: "Top view of the buck converter board",
    imageAspectRatio: "1069 / 610",
  },
  {
    title: "Macro6 Trading Macropad PCB",
    href: "/projects/macro6",
    description: "A six-key USB macropad for trading shortcuts and order entry.",
    imageSrc: "/macropad/Macro6-Exploded-HD.png",
    imageAlt: "Exploded view of the Macro6 keys, knob, display, PCB and enclosure",
    imageAspectRatio: "6 / 5",
    videoSrc: "/macropad/Macro6-Loop.mp4",
  },
];

export default function ProjectsPage() {
  return (
    <section className="project-overview" aria-label="Project overview">
      <p className="mb-3 text-xs text-[var(--color-muted)]">
        See all of my projects on my{" "}
        <a
          href="https://github.com/jasonkdeng"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-link"
        >
          <span className="inline-link-label">GitHub</span>
        </a>
        .
      </p>
      <ul className="project-grid" role="list">
        {projects.map((project, index) => {
          const content = (
            <>
              <div
                className={project.videoSrc ? "project-card-image-wrap preview-frame" : "project-card-image-wrap"}
                style={project.imageAspectRatio ? { aspectRatio: project.imageAspectRatio, width: "100%" } : undefined}
              >
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  className="project-card-image"
                  quality={82}
                  sizes="(max-width: 640px) calc(100vw - 3rem), 656px"
                  placeholder="blur"
                  blurDataURL={shimmerDataUrl}
                  loading={index === 0 ? "eager" : "lazy"}
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "low"}
                  decoding="async"
                />
                {project.videoSrc && (
                  <video
                    src={project.videoSrc}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="project-card-content">
                <div className="project-card-meta-row">
                  <h2 className="project-card-title">{project.title}</h2>
                  {project.year && <span className="project-card-year">{project.year}</span>}
                </div>
                <p className="project-card-description">{project.description}</p>
              </div>
            </>
          );
          const { href } = project;
          return (
            <li key={project.title}>
              {!href ? (
                <div className="project-card">{content}</div>
              ) : project.videoSrc ? (
                <PreviewLink href={href}>{content}</PreviewLink>
              ) : href.startsWith("/") ? (
                <Link href={href} className="project-card">{content}</Link>
              ) : (
                <a className="project-card" href={href} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
