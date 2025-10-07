import { useState, useRef, useEffect } from 'react';
import styles from './Profile.module.scss';

function Profile() {
  const [avatar, setAvatar] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);
  const previousUrlRef = useRef(null);

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith('image/')) {
      setAvatar(file);

      // Revoke previous blob URL to prevent memory leak
      if (previousUrlRef.current) {
        URL.revokeObjectURL(previousUrlRef.current);
      }

      // Create new blob URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      previousUrlRef.current = url;
    } else {
      alert('Vui lòng chọn file ảnh!');
    }
  };

  // Cleanup blob URL when component unmounts
  useEffect(() => {
    return () => {
      if (previousUrlRef.current) {
        URL.revokeObjectURL(previousUrlRef.current);
      }
    };
  }, []);

  // Trigger file input click
  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  // Remove avatar
  const handleRemoveAvatar = () => {
    if (previousUrlRef.current) {
      URL.revokeObjectURL(previousUrlRef.current);
      previousUrlRef.current = null;
    }
    setAvatar(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={styles.profile}>
      <h1 className={styles.title}>👤 Trang cá nhân</h1>

      <div className={styles.card}>
        <div className={styles.avatarSection}>
          <div className={styles.avatarContainer}>
            {previewUrl ? (
              <img src={previewUrl} alt="Avatar" className={styles.avatar} />
            ) : (
              <div className={styles.defaultAvatar}>
                <span className={styles.avatarIcon}>👤</span>
              </div>
            )}
          </div>

          <div className={styles.avatarInfo}>
            <h3>Ảnh đại diện</h3>
            <p>
              {avatar
                ? `File: ${avatar.name} (${(avatar.size / 1024).toFixed(2)} KB)`
                : 'Chưa có ảnh đại diện'}
            </p>
          </div>
        </div>

        <div className={styles.actions}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />

          <button className={styles.btnUpload} onClick={handleButtonClick}>
            📤 Chọn ảnh
          </button>

          {previewUrl && (
            <button className={styles.btnRemove} onClick={handleRemoveAvatar}>
              🗑️ Xóa ảnh
            </button>
          )}
        </div>
      </div>

      <div className={styles.infoCard}>
        <h2>💡 Về Memory Management</h2>
        <div className={styles.infoContent}>
          <div className={styles.infoItem}>
            <h4>🔴 Vấn đề: Memory Leak</h4>
            <p>
              Khi sử dụng <code>URL.createObjectURL()</code> để tạo blob URL cho
              preview ảnh, trình duyệt sẽ giữ file đó trong memory. Nếu không
              revoke (giải phóng) URL này, memory sẽ bị leak.
            </p>
          </div>

          <div className={styles.infoItem}>
            <h4>✅ Giải pháp</h4>
            <p>
              1. <strong>Revoke URL cũ</strong> khi chọn ảnh mới:
              <br />
              <code>URL.revokeObjectURL(previousUrl)</code>
            </p>
            <p>
              2. <strong>Cleanup trong useEffect</strong> khi component unmount:
              <br />
              <code>return () =&gt; URL.revokeObjectURL(url)</code>
            </p>
          </div>

          <div className={styles.infoItem}>
            <h4>🎯 Best Practices</h4>
            <ul>
              <li>Luôn lưu previous URL để revoke khi cần</li>
              <li>Cleanup trong useEffect return function</li>
              <li>Revoke ngay khi không dùng nữa (xóa ảnh, chọn ảnh mới)</li>
              <li>Sử dụng useRef để lưu URL không trigger re-render</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;