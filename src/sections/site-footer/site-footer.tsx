import { Container, Stack } from "@/components/layout/layout";
import type { SiteFooterSection as SiteFooterSectionProps } from "@/domain/sections";

import styles from "./site-footer.module.css";

export function SiteFooterSection({
  businessName,
  description,
  legalNotice,
  variant,
}: SiteFooterSectionProps) {
  return (
    <footer className={`${styles.footer} ${styles[variant]}`}>
      <Container>
        <div className={styles.content}>
          <Stack gap="small">
            <strong>{businessName}</strong>
            {description ? <p>{description}</p> : null}
          </Stack>
        </div>
        <p className={styles.legal}>
          © {new Date().getFullYear()} {legalNotice ?? `${businessName}. Todos os direitos reservados.`}
        </p>
      </Container>
    </footer>
  );
}
