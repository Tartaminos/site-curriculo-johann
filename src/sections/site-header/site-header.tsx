import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/layout";
import { ActionLink } from "@/components/ui/action-link";
import { ContentImage } from "@/components/ui/content-image";
import type { SiteHeaderSection as SiteHeaderSectionProps } from "@/domain/sections";

import { MobileNavigation } from "./mobile-navigation";
import styles from "./site-header.module.css";

export function SiteHeaderSection({
  action,
  businessName,
  closeMenuLabel = "Fechar menu",
  homeHref = "/",
  languageNavigationLabel = "Selecionar idioma",
  languages = [],
  logo,
  menuLabel = "Menu",
  mobileNavigationLabel = "Navegação móvel",
  navigation,
  navigationLabel = "Navegação principal",
}: SiteHeaderSectionProps) {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href={homeHref}>
          {logo ? <ContentImage image={logo} /> : null}
          <span>{businessName}</span>
        </Link>
        <nav aria-label={navigationLabel} className={styles.desktopNavigation}>
          <ul className={styles.navigationList}>
            {navigation.map((item) => (
              <li key={item.id}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.controls}>
          {action ? <ActionLink action={action} /> : null}
          {languages.length > 0 ? (
            <nav aria-label={languageNavigationLabel} className={styles.languages}>
              {languages.map((language) => (
                <Link
                  aria-current={language.isCurrent ? "page" : undefined}
                  aria-label={language.label}
                  className={styles.language}
                  href={language.href}
                  key={language.locale}
                  lang={language.locale}
                >
                  <Image alt="" aria-hidden height={16} src={language.flagSrc} width={24} />
                  <span aria-hidden>{language.locale === "pt-BR" ? "PT" : "EN"}</span>
                </Link>
              ))}
            </nav>
          ) : null}
          <MobileNavigation
            closeLabel={closeMenuLabel}
            items={navigation}
            menuLabel={menuLabel}
            navigationLabel={mobileNavigationLabel}
          />
        </div>
      </Container>
    </header>
  );
}
