import logo from '../../mosh.jpg';
import styles from './Banner.module.css';

function Banner(){
    return(
        <div className={styles.LayoutBanner}>
            <img src={logo} className={styles.logo} alt="logo" />
        </div>
    )
}

export default Banner;
