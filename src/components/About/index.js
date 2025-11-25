import styles from "./About.module.css";

export default function AboutSection() {
  return (
    <section className={styles.about}>
      <h2>Bem-vindo ao HC Channel</h2>
      <p>
        O HC Channel é uma plataforma dedicada ao hardcore nacional e
        internacional, trazendo shows, entrevistas, sessions e gravações raras
        de bandas como Turnstile, Terror, Bayside Kings, Pense e muito mais.
      </p>
      <p>
        Nosso objetivo é destacar a cultura do hardcore, apoiar bandas e
        entregar conteúdo de qualidade para fãs de peso, energia e verdade.
      </p>
    </section>
  );
}