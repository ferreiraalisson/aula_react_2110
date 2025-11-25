import styles from './Header.module.css';
import { Link } from "react-router-dom";
import logoImg  from "../../assets/logo.png";


function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoContainer}>
        <img 
            src={logoImg} 
            alt="HC Channel - Hardcore TV" 
            className={styles.logoImage} 
        />
      </Link>

      <nav className={styles.nav}>
        <Link to="/" className={styles.link}>Home</Link>
        <Link to="/watch" className={styles.link}>Assistir</Link>
      </nav>
    </header>
  );
}

export default Header;