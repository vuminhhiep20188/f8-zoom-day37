import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './UserMenu.module.scss';

// Fake user data
const userData = {
  name: 'Nguyễn Văn A',
  avatar: '👤',
  email: 'user@example.com',
};

const menuItems = [
  { icon: '👤', label: 'Trang cá nhân', path: '/profile' },
  { icon: '📝', label: 'Viết blog', path: '#' },
  { icon: '💾', label: 'Bài viết của tôi', path: '#' },
  { icon: '📚', label: 'Khóa học của tôi', path: '#' },
  { icon: '⚙️', label: 'Cài đặt', path: '#' },
  { icon: '🚪', label: 'Đăng xuất', path: '#', isLogout: true },
];

function UserMenu() {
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
        <span className={styles.avatar}>{userData.avatar}</span>
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          {/* User Info */}
          <div className={styles.userInfo}>
            <span className={styles.userAvatar}>{userData.avatar}</span>
            <div className={styles.userDetails}>
              <h4>{userData.name}</h4>
              <p>{userData.email}</p>
            </div>
          </div>

          {/* Menu Items */}
          <div className={styles.menuList}>
            {menuItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className={`${styles.menuItem} ${
                  item.isLogout ? styles.logout : ''
                }`}
                onClick={() => setIsOpen(false)}
              >
                <span className={styles.menuIcon}>{item.icon}</span>
                <span className={styles.menuLabel}>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default UserMenu;