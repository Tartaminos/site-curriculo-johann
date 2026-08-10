"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { NavigationItem } from "@/domain/content";

import styles from "./site-header.module.css";

interface MobileNavigationProps {
  readonly closeLabel?: string;
  readonly items: readonly NavigationItem[];
  readonly menuLabel?: string;
  readonly navigationLabel?: string;
}

export function MobileNavigation({ closeLabel = "Fechar menu", items, menuLabel = "Menu", navigationLabel = "Navegação móvel" }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function handleClose(): void {
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") handleClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className={styles.mobileNavigation}>
      <button
        aria-controls="mobile-menu"
        aria-expanded={isOpen}
        className={styles.menuButton}
        onClick={() => setIsOpen((current) => !current)}
        ref={buttonRef}
        type="button"
      >
        {menuLabel}
      </button>
      {isOpen ? (
        <div className={styles.mobilePanel} id="mobile-menu">
          <nav aria-label={navigationLabel}>
            <ul className={styles.navigationList}>
              {items.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} onClick={() => setIsOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button className={styles.closeButton} onClick={handleClose} type="button">
            {closeLabel}
          </button>
        </div>
      ) : null}
    </div>
  );
}
