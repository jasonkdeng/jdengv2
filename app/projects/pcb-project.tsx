import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

type PcbProjectProps = {
  title: string;
  summary: string;
  board: StaticImageData;
  schematic: StaticImageData;
  children: React.ReactNode;
};

export function PcbProject({ title, summary, board, schematic, children }: PcbProjectProps) {
  return (
    <article className="space-y-5 text-sm leading-relaxed">
      <Link href="/projects" className="inline-link text-xs">
        <span className="inline-link-label">← All projects</span>
      </Link>
      <header className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        <p>{summary}</p>
      </header>
      <Image
        src={board}
        alt={`3D view of the ${title}`}
        className="h-auto w-full rounded-xl"
        sizes="(max-width: 720px) 100vw, 656px"
        priority
      />
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Circuit design</h2>
        {children}
        <a href={schematic.src} className="block cursor-zoom-in">
          <Image
            src={schematic}
            alt={`Altium schematic for the ${title} — open full size`}
            className="h-auto w-full rounded-xl"
            unoptimized
          />
        </a>
      </section>
    </article>
  );
}
