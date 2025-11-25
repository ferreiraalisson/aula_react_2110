import styles from "./Playlists.module.css";

export default function PlaylistSection() {
  return (
    <section className={styles.PlaylistSection}>
      <h2>Playlists para Entrar no Clima</h2>

      <div className="playlists">
        <iframe
          src="https://open.spotify.com/embed/playlist/37i9dQZF1DX3Kdv0IChEm9?utm_source=generator"
          width="100%"
          height="380"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        ></iframe>

        <iframe
          src="https://open.spotify.com/embed/playlist/37i9dQZF1DX8FwnYE6PRvL?utm_source=generator"
          width="100%"
          height="380"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        ></iframe>
      </div>
    </section>
  );
}