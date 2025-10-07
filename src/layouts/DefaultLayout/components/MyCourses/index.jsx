import { useState, useRef, useEffect } from 'react';
import styles from './MyCourses.module.scss';

// Fake courses data
const myCourses = [
  {
    id: 1,
    title: 'HTML CSS Pro',
    thumbnail: '🎨',
    progress: 75,
  },
  {
    id: 2,
    title: 'JavaScript Pro',
    thumbnail: '💛',
    progress: 45,
  },
  {
    id: 3,
    title: 'ReactJS',
    thumbnail: '⚛️',
    progress: 30,
  },
  {
    id: 4,
    title: 'Node & ExpressJS',
    thumbnail: '🟢',
    progress: 15,
  },
];

function MyCourses() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.container} ref={dropdownRef}>
      <button
        className={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
      >
        Khóa học của tôi
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <h4 className={styles.title}>Khóa học của tôi</h4>
          <div className={styles.coursesList}>
            {myCourses.map((course) => (
              <div key={course.id} className={styles.courseItem}>
                <div className={styles.thumbnail}>{course.thumbnail}</div>
                <div className={styles.courseInfo}>
                  <h5>{course.title}</h5>
                  <div className={styles.progressBar}>
                    <div
                      className={styles.progressFill}
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                  <span className={styles.progressText}>
                    {course.progress}% hoàn thành
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className={styles.viewAll}>Xem tất cả khóa học</button>
        </div>
      )}
    </div>
  );
}

export default MyCourses;