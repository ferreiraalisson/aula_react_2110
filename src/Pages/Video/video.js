// import Header from '../../components/Header';
// import { Footer } from '../../components/Footer';

// function video() {
//     const query = new URLSearchParams(useLocation().search);
//     const data.Id = query.get("v");
//     return (
//         <>
//             <Header />
//             <div style={{ paddingTop: "80px", textAlign: "center" }}>
//                 <iframe
//                     width="100%"
//                     height="500"
//                     src={`https://www.youtube.com/embed/${data.Id}`}
//                     frameBorder="0"
//                     allowFullScreen
//                     title="YouTube Video"
//                 />
//             </div>
//             <Footer />
//         </>
//     );
// }

// export default video;

import React from 'react';
import { useLocation } from 'react-router-dom'; // Importação necessária
import Header from '../../components/Header';
import { Footer } from '../../components/Footer';
import styles from "./Video.module.css";

function Video() { // Componentes devem começar com letra maiúscula
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const videoId = query.get("v"); // Use um nome de variável válido

    // Opcional: Verificar se o ID existe antes de renderizar
    if (!videoId) {
        return <div>Vídeo não encontrado</div>;
    }

    return (
        <>
            <Header />
            <div className={styles.Video} style={{ paddingTop: "80px", textAlign: "center" }}>
                <iframe className={styles.frame}
                    src={`https://www.youtube.com/embed/${videoId}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="YouTube Video"
                />
            </div>
            <Footer />
        </>
    );
}

export default Video;
