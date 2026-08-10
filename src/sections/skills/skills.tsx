import { SectionShell, Stack } from "@/components/layout/layout";
import { Surface } from "@/components/ui/surface";
import type { SkillsSection as SkillsSectionProps } from "@/domain/sections";
import { SectionHeading } from "@/sections/shared/section-heading";

import styles from "./skills.module.css";

export function SkillsSection({ description, id, items, title, variant }: SkillsSectionProps) {
  return (
    <SectionShell className={styles.section} id={id}>
      <Stack gap="large">
        <SectionHeading description={description} title={title} />
        <ul className={`${styles.list} ${styles[variant]}`}>
          {items.map((group) => (
            <li key={group.id}>
              <Surface>
                <h3>{group.name}</h3>
                <ul className={styles.items}>
                  {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </Surface>
            </li>
          ))}
        </ul>
      </Stack>
    </SectionShell>
  );
}
