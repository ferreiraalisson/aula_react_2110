// import React from "react";
// import styles from "./Card.module.css";
// import { useNavigate } from "react-router-dom";

// export default function Card({ data }) {
//   const navigate = useNavigate();
//   const thumbnail = `https://img.youtube.com/vi/${data.Id}/hqdefault.jpg`;
  
//   return (
//     <div className={styles.card} onClick={() => navigate(`/video?v=${data.Id}`)}>
//       <a href={data.URL} target="_blank" rel="noopener noreferrer">
//         <img src={thumbnail} alt={data.Title} />
//         <p>{data.Title}</p>
//       </a>
//     </div>
//   );
// }

import React from "react";
import styles from "./Card.module.css";
import { useNavigate } from "react-router-dom";

export default function Card({ data }) {
  const navigate = useNavigate();
  const thumbnail = `https://img.youtube.com/vi/${data.Id}/hqdefault.jpg`;
  
  return (
    // Adicionamos style={{ cursor: 'pointer' }} para o usuário saber que é clicável
    <div 
      className={styles.card} 
      onClick={() => navigate(`/video?v=${data.Id}`)}
      style={{ cursor: 'pointer' }} 
    >
      {/* Removemos a tag <a> e deixamos apenas a imagem e o título */}
      <img src={thumbnail} alt={data.Title} />
      <p>{data.Title}</p>
    </div>
  );
}