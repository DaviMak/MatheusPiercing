"use client";

import Image from "next/image";
import styles from "./StudioSection.module.css";

import { BASE_PATH } from "./GaleriaSection";

const studioImages = [
  {
    src: `${BASE_PATH}/imagens/studio3.jpeg`,
    alt: "Visão geral do estúdio Matheus Cruz Piercing Studio",
    className: styles.mainImage,
  },
  {
    src: `${BASE_PATH}/imagens/studio5.jpeg`,
    alt: "Detalhes do ambiente do estúdio",
    className: styles.secondaryImage,
  },
  {
    src: `${BASE_PATH}/imagens/studio1.jpeg`,
    alt: "Espaço de atendimento do estúdio",
    className: styles.secondaryImage,
  },
];

export default function StudioSection() {
  return (
    <section id="estudio" className={styles.studio}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>NOSSO ESPAÇO</span>

          <h2>Um ambiente onde cuidado, beleza e segurança se encontram</h2>

          <p>
            Cada detalhe foi pensado para proporcionar uma experiência tranquila e acolhedora.
            Com atenção especial desde o primeiro contato ao acompanhamento pós perfuração
          </p>
        </header>

        <div className={styles.gallery}>
          {studioImages.map((image, index) => (
            <div
              key={image.src}
              className={`${styles.imageWrapper} ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 650px) 100vw, 65vw"
                    : "(max-width: 650px) 50vw, 32vw"
                }
                className={styles.image}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
