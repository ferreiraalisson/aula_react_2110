import styles from "./Card.module.css";

export default function Card({ data }) {
  const thumbnail = `https://img.youtube.com/vi/${data.Id}/hqdefault.jpg`;
  
  return (
    <div className={styles.card}>
      <a href={data.URL} target="_blank" rel="noopener noreferrer">
        <img src={thumbnail} alt={data.Title} />
        <p>{data.Title}</p>
      </a>
    </div>
  );
}
