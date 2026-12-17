"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./HeroSection.module.css";

import { BASE_PATH } from "./GaleriaSection";

export default function HeroSection() {
    return(

<section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>
              Visagismo auricular
            </span>

            <h1>
              Sua expressão,
              <br />
              sua identidade.
            </h1>

            <p>
              Piercing e visagismo auricular em Foz do Iguaçu.
              Descubra a beleza dos detalhes através de
              perfurações e joias escolhidas para você.
            </p>

            <div className={styles.heroActions}>
              <a
                href="https://wa.me/5545991151808"
                className={styles.heroButton}
              >
                Agendar pelo WhatsApp
              </a>

              <a
                href="#galeria"
                className={styles.secondaryButton}
              >
                Conheça nosso trabalho
              </a>
            </div>

            <span className={styles.appointmentNotice}>
              Atendimento exclusivamente com hora marcada.
            </span>
          </div>

          <div id="heroImage" className={styles.heroImage}>
            <Image
              src="imagens/joias-9.jpeg"
              alt="Detalhe de uma joia para piercing"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className={styles.featureImage}
            />
          </div>
        </div>
      </section>
    );
}