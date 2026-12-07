import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { Icon } from "./Icons";
import { AgentPreview, RatePreview } from "./Previews";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <figure className="shot">
        <div className="shot-frame">
          {project.image ? (
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              fill
              sizes="(max-width: 900px) 100vw, 640px"
              style={{ objectFit: "cover", objectPosition: "top left" }}
            />
          ) : (
            <div className="mbody">
              {project.preview === "rates" ? <RatePreview /> : <AgentPreview />}
            </div>
          )}
        </div>
        <figcaption>{project.previewCaption}</figcaption>
      </figure>

      <div className="project-body">
        <p className="project-kind">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <ul className="tags" aria-label="Built with">
          {project.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="project-links">
          {project.live && (
            <a className="button primary" href={project.live} target="_blank" rel="noopener noreferrer">
              Try the live demo <Icon name="arr" />
            </a>
          )}
          <a className="button" href={project.link.href} target="_blank" rel="noopener noreferrer">
            {project.link.label} <Icon name="arr" />
          </a>
        </div>
        <ul className="project-details">
          {project.details.map((d) => <li key={d}>{d}</li>)}
        </ul>
      </div>
    </article>
  );
}
