import Category from "../Categoria/index";
import { videos } from "../../mock/videos";
import styles from "./Container.module.css";

export default function Container() {
  const categorias = [
    { id: "historia", title: "História" },
    { id: "ao-vivo", title: "Ao vivo" },
    { id: "bandas", title: "Bandas" }
  ];

  return (
    <main className={styles.Container}>
      {categorias.map((cat) => {
        const videosDaCategoria = videos.filter((video) => video.category === cat.id);

        return (
          <Category
            
            key={cat.id}
            title={cat.title}
            videos={videosDaCategoria}
          />
        );
      })}
    </main>
  );
}
