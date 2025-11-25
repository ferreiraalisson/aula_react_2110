import styles from './Header.module.css';
import { Link, useNavigate, useLocation } from "react-router-dom";
import logoImg  from "../../assets/logo.png";


function Header( {aoBuscar}) {
  const navigate = useNavigate();
  const location = useLocation();

  // Na watch
  function handleBusca(evento) {
    const termo = evento.target.value;
    if (aoBuscar) {
      aoBuscar(termo);
    }
  }

  // Na Home
  function handleKeyDown(evento) {
    if (evento.key === 'Enter') {
      const termo = evento.target.value;
      if (location.pathname !== '/watch') {
        navigate(`/watch?q=${termo}`);
      }
    }
  }

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoContainer}>
        <img 
            src={logoImg} 
            alt="HC Channel - Hardcore TV" 
            className={styles.logoImage} 
        />
      </Link>

      <div className={styles.searchContainer}>
        <input 
            type="text" 
            placeholder="Buscar vídeo"
            className={styles.searchInput}
            onChange={handleBusca}     
            onKeyDown={handleKeyDown} 
        />
      </div>

      <nav className={styles.nav}>
        <Link to="/" className={styles.link}>Home</Link>
        <Link to="/watch" className={styles.link}>Assistir</Link>
      </nav>
    </header>
  );
}

export default Header;