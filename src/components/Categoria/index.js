import Card from "../Cards/index";
import styles from "./Categoria.module.css";

export default function Categoria({ title, videos }) {
    
  return (
    <section className={styles.categoria}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.carousel}>
        {videos.map((video) => (
          
          <Card key={video.Id} data={video} />
        ))}
      </div>
    </section>
  );
}
