import { SectionShell, Stack } from "@/components/layout/layout";
import { Surface } from "@/components/ui/surface";
import type { ProjectsSection as ProjectsSectionProps } from "@/domain/sections";
import { SectionHeading } from "@/sections/shared/section-heading";

import styles from "./projects.module.css";

function ProjectLink({ href, label, newWindowLabel }: { readonly href: string; readonly label: string; readonly newWindowLabel: string }) {
  return <a href={href} rel="noopener noreferrer" target="_blank">{label}<span className={styles.newWindow}> ({newWindowLabel})</span></a>;
}

export function ProjectsSection({ description, id, items, liveLabel, newWindowLabel, repositoryLabel, title, variant }: ProjectsSectionProps) {
  return (
    <SectionShell className={styles.section} id={id} surface="alternate">
      <Stack gap="large">
        <SectionHeading description={description} title={title} />
        <ul className={`${styles.list} ${styles[variant]}`}>
          {items.map((project) => (
            <li key={project.id}>
              <Surface featured={variant === "featured"}>
                <article className={styles.project}>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul className={styles.technologies}>
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  {project.highlights?.length ? <ul className={styles.highlights} role="list">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul> : null}
                  {project.repositoryUrl || project.liveUrl ? <div className={styles.links}>
                    {project.repositoryUrl ? <ProjectLink href={project.repositoryUrl} label={repositoryLabel} newWindowLabel={newWindowLabel} /> : null}
                    {project.liveUrl ? <ProjectLink href={project.liveUrl} label={liveLabel} newWindowLabel={newWindowLabel} /> : null}
                  </div> : null}
                </article>
              </Surface>
            </li>
          ))}
        </ul>
      </Stack>
    </SectionShell>
  );
}
