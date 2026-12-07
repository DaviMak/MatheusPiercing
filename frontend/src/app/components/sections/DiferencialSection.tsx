import styles from "./DiferencialSection.module.css";

const differentials = [
  {
    icon: "fa-compass-drafting",
    title: "Planejamento personalizado",
    description:
      "Cada perfuração é planejada considerando o formato, as proporções e as características de cada orelha.",
  },
  {
    icon: "fa-gem",
    title: "Joias de alta qualidade",
    description:
      "Utilizamos exclusivamente joias de alta qualidade, escolhidas com atenção aos detalhes de cada composição.",
  },
  {
    icon: "fa-shield",
    title: "Segurança e cuidado",
    description:
      "Compromisso com procedimentos responsáveis e atenção ao processo de cicatrização.",
  },
  {
    icon: "fa-hand-holding-heart",
    title: "Acompanhamento humanizado",
    description:
      "Cuidado individualizado do primeiro contato ao pós-perfuração, com acompanhamento gratuito.",
  },
];

export default function DifferentialsSection() {
  return (
    <section id="diferenciais" className={styles.differentials}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>O QUE FAZ A DIFERENÇA</span>
            <h2>Cada detalhe importa.</h2>
          </div>

          <p>
            Mais do que realizar uma perfuração, buscamos oferecer
            uma experiência personalizada, segura e cuidadosa
            em cada etapa.
          </p>
        </header>

        <div className={styles.grid}>
          {differentials.map((item, index) => (
            <article className={styles.item} key={item.title}>

              <i
                className={`fas ${item.icon} ${styles.icon}`}
                aria-hidden="true"
              />

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
