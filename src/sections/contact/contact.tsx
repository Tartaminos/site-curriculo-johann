import { SectionShell, Stack } from "@/components/layout/layout";
import { ActionLink } from "@/components/ui/action-link";
import type { ContactSection as ContactSectionProps } from "@/domain/sections";
import { SectionHeading } from "@/sections/shared/section-heading";

import styles from "./contact.module.css";

export function ContactSection({ action, description, id, title }: ContactSectionProps) {
  return (
    <SectionShell id={id} surface="alternate">
      <Stack gap="large">
        <SectionHeading description={description} title={title} />
        <div className={styles.action}>
          <ActionLink action={action} />
        </div>
      </Stack>
    </SectionShell>
  );
}
