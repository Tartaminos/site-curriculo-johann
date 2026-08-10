import { SectionShell, Stack } from "@/components/layout/layout";
import type { ExperienceSection as ExperienceSectionProps } from "@/domain/sections";
import { SectionHeading } from "@/sections/shared/section-heading";

import styles from "./experience.module.css";

export function ExperienceSection({ description, id, items, title, variant }: ExperienceSectionProps) {
  return (
    <SectionShell id={id} surface="alternate">
      <Stack gap="large">
        <SectionHeading description={description} title={title} />
        <ol className={`${styles.list} ${styles[variant]}`}>
          {items.map((item) => (
            <li className={styles.item} key={item.id}>
              <article>
                <div className={styles.heading}>
                  <div>
                    <h3>{item.role}</h3>
                    <p className={styles.company}>{item.company}</p>
                  </div>
                  <p className={styles.period}>
                    <time>{item.startDate}</time>{item.endDate ? <> — <time>{item.endDate}</time></> : null}
                  </p>
                </div>
                {item.location || item.workModel ? <p className={styles.meta}>{[item.location, item.workModel].filter(Boolean).join(" · ")}</p> : null}
                {item.summary ? <p>{item.summary}</p> : null}
                <ul className={styles.achievements}>
                  {item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </Stack>
    </SectionShell>
  );
}

