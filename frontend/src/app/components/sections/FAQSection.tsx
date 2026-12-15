"use client";

import { useState } from "react";
import styles from "./FAQSection.module.css";

type FAQItem = {
  question: string;
  answer: string;
};

const faqItems: FAQItem[] = [
  {
    question: "O que é visagismo auricular?",
    answer:
      "O visagismo auricular é uma abordagem personalizada para a escolha e combinação de piercings e joias, levando em consideração as características únicas da orelha de cada pessoa. O objetivo é criar uma composição harmoniosa que valorize a beleza natural da orelha e reflita o estilo e a personalidade do indivíduo.",
  },
  {
    question: "O que é visagismo auricular?",
    answer:
      "O visagismo auricular é uma abordagem personalizada para a escolha e combinação de piercings e joias, levando em consideração as características únicas da orelha de cada pessoa. O objetivo é criar uma composição harmoniosa que valorize a beleza natural da orelha e reflita o estilo e a personalidade do indivíduo.",
  },
  {
    question: "O que é visagismo auricular?",
    answer:
      "O visagismo auricular é uma abordagem personalizada para a escolha e combinação de piercings e joias, levando em consideração as características únicas da orelha de cada pessoa. O objetivo é criar uma composição harmoniosa que valorize a beleza natural da orelha e reflita o estilo e a personalidade do indivíduo.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggleQuestion(index: number) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <section id="faq" className={styles.faqSection}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>DÚVIDAS FREQUENTES</span>

          <h2>Tudo o que você precisa saber.</h2>

          <p>
            Reunimos algumas informações para que você tenha
            mais tranquilidade antes de realizar seu piercing.
          </p>
        </header>

        <div className={styles.faqList}>
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`${styles.faqItem} ${
                  isOpen ? styles.active : ""
                }`}
              >
                <button
                  type="button"
                  className={styles.question}
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>

                  <i
                    className={`fa-solid ${
                      isOpen ? "fa-minus" : "fa-plus"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={`${styles.answerWrapper} ${
                    isOpen ? styles.answerOpen : ""
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className={styles.answer}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div id="contato" className={styles.contact}>
          <h3>Ainda tem alguma dúvida?</h3>

          <p>
            Entre em contato e converse diretamente com o Matheus.
          </p>

          <a
            href="https://wa.me/5545991151808"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactButton}
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true" />
            Falar pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
