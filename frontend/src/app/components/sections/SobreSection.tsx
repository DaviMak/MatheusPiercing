"use client";

import Image from "next/image";
import styles from "./SobreSection.module.css";
import { BASE_PATH } from "./GaleriaSection";


export default function SobreSection() {
    return(

    <section id="sobre" className={styles.about}>
        <div className={`container ${styles.aboutContent}`}>
            <div className={styles.aboutImage}>
            <Image
                src={`${BASE_PATH}/imagens/matheuscruz.jpeg`}
                alt="Matheus Cruz, profissional de piercing"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.aboutPhoto}
            />
            </div>        

            <div className={styles.aboutText}>
                <span className={styles.aboutEyebrow}>
                SOBRE MATHEUS CRUZ
                </span>

                <h2 /*className={styles.font}*/>
                Experiência, técnica e personalidade em cada detalhe.
                </h2>

                <p>
                Atuando como piercer desde 2018, Matheus Cruz construiu
                uma trajetória marcada pela dedicação à arte da
                perfuração e pelo cuidado individualizado.
                </p>

                <p>
                Com mais de 20 mil clientes atendidos no Brasil e em
                outros países, seu trabalho vai além da realização de
                piercings: cada projeto é pensado para valorizar a
                anatomia, respeitar a personalidade e proporcionar
                uma experiência segura e acolhedora.
                </p>

                <div className={styles.aboutStats}>
                <div>
                    <strong>Exclusividade</strong>
                    <span>Atendimentos personalizados</span>
                </div>

                <div>
                    <strong>20 mil+</strong>
                    <span>Clientes atendidos</span>
                </div>

                <div>
                    <strong>14+</strong>
                    <span>Países alcançados</span>
                </div>

                <div>
                    <strong>300 mi+</strong>
                    <span>Visualizações</span>
                </div>
                </div>
            </div>
        </div>
    </section>);
}