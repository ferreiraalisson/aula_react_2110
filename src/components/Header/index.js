import styles from './Header.module.css';
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className={styles.header}>
      <span className={styles.logo}>HC Channel</span>

      <nav className={styles.nav}>
        <Link to="/" className={styles.link}>Home</Link>
        <Link to="/watch" className={styles.link}>Assistir</Link>
      </nav>
    </header>
  );
}

export default Header;