import { Link } from 'react-router-dom';
import styles from './AppLogo.module.scss';

function AppLogo() {
  return (
    <Link to="/" className={styles.logoContainer}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>F8</span>
      </div>
      <div className={styles.logoText}>
        <span className={styles.mainText}>Học Lập Trình</span>
        <span className={styles.subText}>Để Đi Làm</span>
      </div>
    </Link>
  );
}

export default AppLogo;