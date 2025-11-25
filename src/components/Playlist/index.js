import styles from "./Playlists.module.css";

export default function PlaylistSection() {
  return (
    <section className={styles.PlaylistSection}>
  <h2>Playlists</h2>

      <div className={styles.playlists}>
        {[
          "https://open.spotify.com/embed/playlist/37i9dQZF1EIdtGpU4AUPaC",
          "https://open.spotify.com/embed/playlist/59BcaliSJ4ib7R8miNdK7K",
          "https://open.spotify.com/embed/playlist/37i9dQZF1DXdiUbJTV2anj",
          "https://open.spotify.com/embed/playlist/6Afo6S5Ko8SgPRZxIh9YRi",
        ].map((url, index) => (
          <iframe
            key={index}
            title={`Playlist Spotify ${index + 1}`}
            src={`${url}?utm_source=generator`}
            width="100%"
            height="380"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          ></iframe>
        ))}
      </div>
    </section>
  );
}