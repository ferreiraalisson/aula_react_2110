import styles from './Banner.module.css';
import { useEffect, useState } from "react";
import turnstileImg from "../../assets/turnstile.jpg";
import terrorImg from "../../assets/terror.jpg";
import auroraImg from "../../assets/aurora.jpg";

const slides = [
  {
    title: "Turnstile ao vivo em Los Angeles",
    description: "A performance mais energética do hardcore moderno.",
    image: turnstileImg,
  },
  {
    title: "Terror – Live in Berlin",
    description: "Hardcore direto da Europa com peso e intensidade.",
    image: terrorImg,
  },
  {
    title: "Aurora – Pulso Fest 2025",
    description: "Hardcore de brasilia em terras cariocas.",
    image: auroraImg,
  },
];

function Banner(){
    const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000); // muda a cada 5s

    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <div
      className={styles.banner}
      style={{ backgroundImage: `url(${slide.image})` }}
    >
      <div className={styles.content}>
        <h1>{slide.title}</h1>
        <p>{slide.description}</p>
      </div>

      <div className={styles.indicators}>
        {slides.map((_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${i === index ? styles.active : ""}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Banner;
