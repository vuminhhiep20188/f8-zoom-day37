import { useState, useRef, useEffect } from 'react';
import styles from './SearchForm.module.scss';

// Fake data
const searchData = {
  courses: [
    {
      id: 1,
      icon: '📚',
      title: 'Lập trình JavaScript cơ bản',
      desc: 'Khóa học JS từ cơ bản đến nâng cao',
    },
    {
      id: 2,
      icon: '⚛️',
      title: 'ReactJS từ cơ bản đến nâng cao',
      desc: 'Xây dựng ứng dụng web với React',
    },
    {
      id: 3,
      icon: '🎨',
      title: 'HTML CSS từ Zero đến Hero',
      desc: 'Làm chủ HTML CSS trong 4 tuần',
    },
  ],
  posts: [
    {
      id: 1,
      icon: '📝',
      title: 'Tổng hợp các tips JavaScript hay',
      desc: 'Bài viết',
    },
    {
      id: 2,
      icon: '📝',
      title: 'Cách sử dụng ES6 hiệu quả',
      desc: 'Bài viết',
    },
    {
      id: 3,
      icon: '📝',
      title: 'JavaScript Array Methods',
      desc: 'Bài viết',
    },
  ],
  videos: [
    {
      id: 1,
      icon: '🎬',
      title: 'JavaScript Tutorial for Beginners',
      desc: 'Video - 45 phút',
    },
    {
      id: 2,
      icon: '🎬',
      title: 'Modern JavaScript ES6+',
      desc: 'Video - 1 giờ 20 phút',
    },
  ],
};

function SearchForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const searchRef = useRef(null);

  // Close dropdown when click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.searchContainer} ref={searchRef}>
      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Tìm kiếm khóa học, bài viết, video..."
          className={styles.searchInput}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onFocus={() => setIsOpen(true)}
        />
      </div>

      {isOpen && (
        <div className={styles.searchResults}>
          {/* Courses Section */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h4>KHÓA HỌC</h4>
            </div>
            {searchData.courses.map((course) => (
              <div key={course.id} className={styles.resultItem}>
                <span className={styles.itemIcon}>{course.icon}</span>
                <div className={styles.itemInfo}>
                  <h5>{course.title}</h5>
                  <p>{course.desc}</p>
                </div>
              </div>
            ))}
            <button className={styles.seeMore}>Xem thêm khóa học</button>
          </div>

          {/* Posts Section */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h4>BÀI VIẾT</h4>
            </div>
            {searchData.posts.map((post) => (
              <div key={post.id} className={styles.resultItem}>
                <span className={styles.itemIcon}>{post.icon}</span>
                <div className={styles.itemInfo}>
                  <h5>{post.title}</h5>
                  <p>{post.desc}</p>
                </div>
              </div>
            ))}
            <button className={styles.seeMore}>Xem thêm bài viết</button>
          </div>

          {/* Videos Section */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h4>VIDEO</h4>
            </div>
            {searchData.videos.map((video) => (
              <div key={video.id} className={styles.resultItem}>
                <span className={styles.itemIcon}>{video.icon}</span>
                <div className={styles.itemInfo}>
                  <h5>{video.title}</h5>
                  <p>{video.desc}</p>
                </div>
              </div>
            ))}
            <button className={styles.seeMore}>Xem thêm video</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchForm;