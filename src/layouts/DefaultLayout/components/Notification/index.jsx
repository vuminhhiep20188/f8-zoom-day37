import { useState, useRef, useEffect } from 'react';
import styles from './Notification.module.scss';

// Fake notifications data
const notifications = [
  {
    id: 1,
    icon: '🎉',
    title: 'Chúc mừng bạn đã hoàn thành khóa học',
    desc: 'JavaScript cơ bản',
    time: '5 phút trước',
    isRead: false,
  },
  {
    id: 2,
    icon: '📢',
    title: 'F8 thông báo',
    desc: 'Khóa học ReactJS Pro sắp ra mắt',
    time: '1 giờ trước',
    isRead: false,
  },
  {
    id: 3,
    icon: '💬',
    title: 'Bạn có bình luận mới',
    desc: 'Trong bài "Cách sử dụng useState"',
    time: '2 giờ trước',
    isRead: true,
  },
  {
    id: 4,
    icon: '👍',
    title: 'Ai đó đã thích bài viết của bạn',
    desc: '"JavaScript Tips & Tricks"',
    time: '1 ngày trước',
    isRead: true,
  },
  {
    id: 5,
    icon: '🎓',
    title: 'Bạn vừa nhận được chứng chỉ',
    desc: 'Hoàn thành HTML CSS Pro',
    time: '2 ngày trước',
    isRead: true,
  },
];

function Notification() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Count unread notifications
  const unreadCount = notifications.filter((n) => !n.isRead).length;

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
        <span className={styles.icon}>🔔</span>
        {unreadCount > 0 && (
          <span className={styles.badge}>{unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <div className={styles.header}>
            <h4>Thông báo</h4>
            <button className={styles.markAll}>Đánh dấu đã đọc</button>
          </div>

          <div className={styles.notificationsList}>
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`${styles.notificationItem} ${
                  !notification.isRead ? styles.unread : ''
                }`}
              >
                <span className={styles.notifIcon}>{notification.icon}</span>
                <div className={styles.notifContent}>
                  <h5>{notification.title}</h5>
                  <p>{notification.desc}</p>
                  <span className={styles.time}>{notification.time}</span>
                </div>
                {!notification.isRead && (
                  <span className={styles.unreadDot}></span>
                )}
              </div>
            ))}
          </div>

          <button className={styles.viewAll}>Xem tất cả thông báo</button>
        </div>
      )}
    </div>
  );
}

export default Notification;