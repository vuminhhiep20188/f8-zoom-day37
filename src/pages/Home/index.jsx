import { Link } from 'react-router-dom';
import styles from './Home.module.scss';

function Home() {
  return (
    <div className={styles.home}>
      <div className={styles.hero}>
        <h1 className={styles.title}>🚀 Chào mừng đến với F8</h1>
        <p className={styles.subtitle}>
          Học Lập Trình Để Đi Làm - Nền tảng học lập trình hàng đầu Việt Nam
        </p>
        <div className={styles.buttons}>
          <Link to="/modal-demo" className={styles.btnPrimary}>
            Demo Modal System
          </Link>
          <Link to="/scroll-demo" className={styles.btnSecondary}>
            Demo Scroll To Top
          </Link>
          <Link to="/profile" className={styles.btnSecondary}>
            Xem Profile
          </Link>
        </div>
      </div>

      <div className={styles.features}>
        <div className={styles.feature}>
          <div className={styles.featureIcon}>🎨</div>
          <h3>Component Structure</h3>
          <p>Học cách chia components hợp lý dựa trên UI thực tế</p>
        </div>

        <div className={styles.feature}>
          <div className={styles.featureIcon}>🪟</div>
          <h3>Modal System</h3>
          <p>Xây dựng Modal component hoàn chỉnh từ scratch</p>
        </div>

        <div className={styles.feature}>
          <div className={styles.featureIcon}>⬆️</div>
          <h3>Scroll Detection</h3>
          <p>Quản lý events và cleanup với useEffect</p>
        </div>

        <div className={styles.feature}>
          <div className={styles.featureIcon}>📸</div>
          <h3>File Upload</h3>
          <p>Preview image và quản lý memory với blob URLs</p>
        </div>
      </div>

      <div className={styles.info}>
        <h2>📚 Kiến thức học được</h2>
        <ul className={styles.list}>
          <li>✅ Chia component structure theo UI thực tế (F8 Layout)</li>
          <li>✅ Xây dựng Modal system với đầy đủ props và animations</li>
          <li>✅ Quản lý events (scroll, keydown, click) với useEffect</li>
          <li>✅ Cleanup để tránh memory leaks</li>
          <li>✅ File upload với preview và blob URL management</li>
          <li>✅ CSS Modules và animations</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;