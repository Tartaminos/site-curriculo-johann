import { SectionShell, Stack } from "@/components/layout/layout";
import type { EducationSection as EducationSectionProps } from "@/domain/sections";
import { SectionHeading } from "@/sections/shared/section-heading";

import styles from "./education.module.css";

export function EducationSection({ description, id, items, title, variant }: EducationSectionProps) {
  return (
    <SectionShell id={id}>
      <Stack gap="large">
        <SectionHeading description={description} title={title} />
        <ul className={`${styles.list} ${styles[variant]}`}>
          {items.map((entry) => <li key={entry.id}>
            <article>
              <h3>{entry.course}</h3>
              {entry.degree ? <p>{entry.degree}</p> : null}
              <p className={styles.institution}>{entry.institution}</p>
              {entry.startDate || entry.endDate ? <p className={styles.period}>{[entry.startDate, entry.endDate].filter(Boolean).join(" — ")}</p> : null}
              {entry.description ? <p>{entry.description}</p> : null}
            </article>
          </li>)}
        </ul>
      </Stack>
    </SectionShell>
  );
}

