import styles from "./Card.module.css";

export default function Card({ data }) {
  return (
    <div className={styles.card}>
      <a href={data.URL} target="_blank" rel="noopener noreferrer">
        <img src={data.Cover} alt={data.Title} />
      </a>

      <h4>{data.Title}</h4>
    </div>
  );
}
