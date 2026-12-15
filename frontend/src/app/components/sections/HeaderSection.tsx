"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./HeaderSection.module.css";

import { BASE_PATH } from "./GaleriaSection";

const navigationLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Estúdio", href: "#estudio" },
  { label: "Contato", href: "#contato" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return (
    <>

      <header className={styles.header}>
        <div className={`container ${styles.headerContent}`}>
          <a href="/" className={styles.brand}>
            <Image
              src={`${BASE_PATH}/imagens/logonova.png`}
              alt="Matheus Cruz Piercing Studio"
              width={600}
              height={180}
              priority
              className={styles.logo}
            />
          </a>

          {/* Navegação desktop */}
          <nav className={styles.navigation}>
            {navigationLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Botão hamburger mobile */}
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <i className="fa-solid fa-bars" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Fundo escurecido */}
      <button
        type="button"
        className={`${styles.overlay} ${
          menuOpen ? styles.overlayOpen : ""
        }`}
        onClick={closeMenu}
        aria-label="Fechar menu"
        tabIndex={menuOpen ? 0 : -1}
        aria-hidden={!menuOpen}
      />

      {/* Menu lateral */}
      <aside
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.menuHeader}>
          <span>NAVEGAÇÃO</span>

          <button
            type="button"
            className={styles.closeButton}
            onClick={closeMenu}
            aria-label="Fechar menu"
            tabIndex={menuOpen ? 0 : -1}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <nav className={styles.mobileNavigation}>
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              {link.label}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
