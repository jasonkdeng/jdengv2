import Link from "next/link";
import { ProjectVisual } from "./project-visual";
import "./gallery.css";

const projects = [
  {
    title: "Macro6",
    year: "Added 2026",
    href: "/projects/macro6",
    description: "A six-key USB macropad for trading shortcuts and order entry.",
    discipline: "Embedded systems",
    ratio: "1840 / 2660",
    imageSrc: "/macropad/Macro6-Exploded-HD.png",
    imageAlt: "Exploded view of the Macro6 keys, knob, display, PCB and enclosure",
    videoSrc: "/macropad/Macro6-Loop.mp4",
  },
  {
    title: "Q-Bot",
    href: "/blog/quadruped",
    description: "Designing and iterating on the hip, thigh and shin of a quadruped robot.",
    year: "2026",
    discipline: "Robotics",
    ratio: "1649 / 868",
    imageSrc: "/fullassy1.webp",
    imageAlt: "Four CAD views of the first Q-Bot leg assembly",
  },
  {
    title: "LDO Regulator PCB",
    year: "Added 2026",
    href: "/projects/ldo-regulator",
    description: "A circuit board for low-dropout voltage regulation.",
    discipline: "Electronics",
    ratio: "919 / 515",
    imageSrc: "/ldo-converter.png",
    imageAlt: "Angled view of the low-dropout regulator board",
  },
  {
    title: "Buck Converter PCB",
    year: "Added 2026",
    href: "/projects/buck-converter",
    description: "A circuit board for stepping down DC voltage.",
    discipline: "Electronics",
    ratio: "1069 / 610",
    imageSrc: "/buck-converter.png",
    imageAlt: "Top view of the buck converter board",
  },
  {
    title: "Edex",
    description: "A platform for filesystem-native retrieval for agents.",
    year: "2026",
    discipline: "Software",
    ratio: "3 / 2",
    imageSrc: "/EdexMockup.webp",
    imageAlt: "Edex platform preview",
    href: "https://tryedex.com",
  },
  {
    title: "Waturbine",
    description: "Web Dev lead, Controls and Mechanical Team Member.",
    year: "2025-Present",
    discipline: "Controls / Web",
    ratio: "44 / 25",
    imageSrc: "/WaturbineMockup2.png",
    imageAlt: "Waturbine Website Preview",
    href: "https://waturbine.ca",
  },
  {
    title: "GrassrootsKW",
    description: "Platform for Environmental Event Outreach and Community Building.",
    year: "2025-Present",
    discipline: "Web",
    ratio: "44 / 25",
    imageSrc: "/GrassrootsMockup.png",
    imageAlt: "Grassroots project preview",
    href: "https://grassrootskw.org",
  },
  {
    title: "Agely",
    description: "Web Navigation for the unfamiliar. 1st Place @ Spurhacks",
    year: "2025",
    discipline: "Software",
    ratio: "44 / 25",
    imageSrc: "/Agely1.png",
    imageAlt: "Agely Preview",
    href: "https://devpost.com/software/agely",
  },
  {
    title: "The Question of Congestion",
    description: "A deep RNN data analysis of Congestion Patterns in Downtown Toronto.",
    year: "2025",
    discipline: "Machine learning",
    ratio: "44 / 25",
    imageSrc: "/Industry4.png",
    imageAlt: "The Question of Congestion Preview",
  },
];

export default function ProjectsPage() {
  return (
    <section className="gallery" aria-label="Projects">
      <ol className="exhibits" role="list">
        {projects.map((project, index) => {
          const { href } = project;
          const external = href?.startsWith("https://");
          const figure = (
            <figure>
              <div className="notation">
                <span>Fig. {String(index + 1).padStart(2, "0")}</span>
                <span>{project.discipline}</span>
                {project.year && <span>{project.year}</span>}
              </div>
              <ProjectVisual
                src={project.imageSrc}
                alt={project.imageAlt}
                ratio={project.ratio}
                video={project.videoSrc}
                priority={index < 2}
              />
              <figcaption>
                <h2>
                  {project.title}
                  {href && <span aria-hidden="true">{external ? "↗" : "→"}</span>}
                </h2>
                <p>{project.description}</p>
              </figcaption>
            </figure>
          );
          return (
            <li key={project.title}>
              {!href ? figure : external ? (
                <a href={href} target="_blank" rel="noopener noreferrer">{figure}</a>
              ) : (
                <Link href={href}>{figure}</Link>
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-16 text-sm text-[var(--color-muted)]">
        See all of my projects on my{" "}
        <a href="https://github.com/jasonkdeng" target="_blank" rel="noopener noreferrer" className="inline-link">
          <span className="inline-link-label">GitHub</span>
        </a>.
      </p>
    </section>
  );
}
