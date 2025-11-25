import Category from "../Categoria/index";
import { videos } from "../../mock/videos";
import styles from "./Container.module.css";

export default function Container({busca = ""}) {
  const categorias = [
    { id: "historia", title: "História" },
    { id: "ao-vivo", title: "Ao vivo" },
    { id: "bandas", title: "Bandas" }
  ];

  const temResultado = videos.some((video) => {

    const termo = busca ? busca.toLowerCase() : "";
    
    const tituloVideo = (video.title || video.Title || "").toLowerCase();
    
    return tituloVideo.includes(termo);
  });

  // Se NÃO tem resultado e a busca NÃO está vazia, mostra a mensagem de erro
  if (!temResultado && busca.length > 0) {
    return (
      <section className={styles.notFound}>
        <h3>Nenhum vídeo encontrado para "{busca}"</h3>
        <p>Tente buscar por outro termo ou navegue pelas categorias do assistir.</p>
        <img 
            src="https://media.giphy.com/media/g01ZnwAUvutuK8GIQn/giphy.gif" 
            alt="Not Founding" 
            className={styles.notFoundImg}
        />
      </section>
    );
  }

  return (
    <main className={styles.Container}>
      {categorias.map((cat) => {
        const videosFiltrados = videos.filter((video) => {
        const pertenceCategoria = video.category === cat.id;

        const termoBusca = busca ? busca.toLowerCase() : "";
        const tituloVideo = video.Title ? video.Title.toLowerCase() : "";

        const correspondeBusca = tituloVideo.includes(termoBusca);

          return pertenceCategoria && correspondeBusca;
        })

        if (videosFiltrados.length === 0) return null;

        return (
          <Category
            
            key={cat.id}
            title={cat.title}
            videos={videosFiltrados}
          />
        );
      })}
    </main>
  );
}
