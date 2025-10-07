import { useState, useEffect } from 'react';
import styles from './GoToTop.module.scss';

function GoToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Listen to scroll event
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button className={styles.button} onClick={scrollToTop} title="Lên đầu trang">
      ⬆️
    </button>
  );
}

export default GoToTop;