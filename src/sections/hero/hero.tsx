import {
  Cluster,
  Grid,
  SectionShell,
  Stack,
} from "@/components/layout/layout";
import { ActionLink } from "@/components/ui/action-link";
import { ContentImage } from "@/components/ui/content-image";
import { Heading, Text } from "@/components/ui/typography";
import type { HeroSection as HeroSectionProps } from "@/domain/sections";

import shared from "@/sections/shared/sections.module.css";
import styles from "./hero.module.css";

export function HeroSection({
  actions,
  description,
  eyebrow,
  id,
  image,
  role,
  title,
  variant,
}: HeroSectionProps) {
  const content = (
    <Stack className={variant === "centered" ? shared.centered : undefined} gap="large">
      {variant === "centered" && image ? (
        <ContentImage className={styles.portrait} image={image} />
      ) : null}
      <Stack className={variant === "centered" ? styles.centeredText : undefined} gap="small">
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <Heading level={1} size="display">
          {title}
        </Heading>
        {role ? <p className={styles.role}>{role}</p> : null}
        <Text tone="muted">{description}</Text>
      </Stack>
      {actions.length > 0 ? (
        <Cluster align={variant === "centered" ? "center" : "start"}>
          {actions.map((action, index) => (
            <ActionLink action={action} key={action.id} variant={index === 0 ? "primary" : "secondary"} />
          ))}
        </Cluster>
      ) : null}
    </Stack>
  );

  return (
    <SectionShell className={styles.hero} id={id}>
      {variant === "split" && image ? (
        <Grid gap="large" minimum="wide">
          {content}
          <ContentImage image={image} />
        </Grid>
      ) : (
        content
      )}
    </SectionShell>
  );
}
