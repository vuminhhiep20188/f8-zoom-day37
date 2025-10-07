import { useState } from 'react';
import Modal from '../../components/Modal';
import styles from './ModalDemo.module.scss';

function ModalDemo() {
  const [modal1Open, setModal1Open] = useState(false);
  const [modal2Open, setModal2Open] = useState(false);
  const [modal3Open, setModal3Open] = useState(false);
  const [modal4Open, setModal4Open] = useState(false);
  const [modal5Open, setModal5Open] = useState(false);

  const handleAfterOpen = (modalName) => {
    console.log(`${modalName} đã mở`);
  };

  const handleAfterClose = (modalName) => {
    console.log(`${modalName} đã đóng`);
  };

  return (
    <div className={styles.modalDemo}>
      <h1 className={styles.title}>🪟 Modal System Demo</h1>
      <p className={styles.subtitle}>
        Demo đầy đủ tính năng của Modal component
      </p>

      <div className={styles.demoGrid}>
        {/* Demo 1: Basic Modal */}
        <div className={styles.demoCard}>
          <div className={styles.demoHeader}>
            <h3>1️⃣ Basic Modal</h3>
            <span className={styles.badge}>Cơ bản</span>
          </div>
          <p className={styles.demoDesc}>
            Modal đơn giản với animation mặc định. Click overlay hoặc nhấn ESC
            để đóng.
          </p>
          <button className={styles.btnDemo} onClick={() => setModal1Open(true)}>
            Mở Modal 1
          </button>
        </div>

        {/* Demo 2: Custom Animation */}
        <div className={styles.demoCard}>
          <div className={styles.demoHeader}>
            <h3>2️⃣ Custom Animation</h3>
            <span className={styles.badge}>Animation</span>
          </div>
          <p className={styles.demoDesc}>
            Modal với closeTimeoutMS=300 để tạo animation đóng mượt mà hơn.
          </p>
          <button className={styles.btnDemo} onClick={() => setModal2Open(true)}>
            Mở Modal 2
          </button>
        </div>

        {/* Demo 3: No Overlay Close */}
        <div className={styles.demoCard}>
          <div className={styles.demoHeader}>
            <h3>3️⃣ Không đóng khi click overlay</h3>
            <span className={styles.badge}>Custom</span>
          </div>
          <p className={styles.demoDesc}>
            shouldCloseOnOverlayClick=false - Chỉ đóng bằng button hoặc ESC.
          </p>
          <button className={styles.btnDemo} onClick={() => setModal3Open(true)}>
            Mở Modal 3
          </button>
        </div>

        {/* Demo 4: No ESC Close */}
        <div className={styles.demoCard}>
          <div className={styles.demoHeader}>
            <h3>4️⃣ Không đóng khi nhấn ESC</h3>
            <span className={styles.badge}>Custom</span>
          </div>
          <p className={styles.demoDesc}>
            shouldCloseOnEsc=false - Chỉ đóng bằng button hoặc click overlay.
          </p>
          <button className={styles.btnDemo} onClick={() => setModal4Open(true)}>
            Mở Modal 4
          </button>
        </div>

        {/* Demo 5: Custom Styling */}
        <div className={styles.demoCard}>
          <div className={styles.demoHeader}>
            <h3>5️⃣ Custom Styling</h3>
            <span className={styles.badge}>Style</span>
          </div>
          <p className={styles.demoDesc}>
            Modal với custom className để override styles mặc định.
          </p>
          <button className={styles.btnDemo} onClick={() => setModal5Open(true)}>
            Mở Modal 5
          </button>
        </div>
      </div>

      {/* Modal 1: Basic */}
      <Modal isOpen={modal1Open} onRequestClose={() => setModal1Open(false)}>
        <div className={styles.modalContent}>
          <h2>✨ Basic Modal</h2>
          <p>
            Đây là modal cơ bản với các tính năng mặc định:
          </p>
          <ul>
            <li>✅ Click overlay để đóng</li>
            <li>✅ Nhấn ESC để đóng</li>
            <li>✅ Animation mặc định</li>
          </ul>
          <button
            className={styles.btnClose}
            onClick={() => setModal1Open(false)}
          >
            Đóng Modal
          </button>
        </div>
      </Modal>

      {/* Modal 2: Custom Animation */}
      <Modal
        isOpen={modal2Open}
        onRequestClose={() => setModal2Open(false)}
        closeTimeoutMS={300}
        onAfterOpen={() => handleAfterOpen('Modal 2')}
        onAfterClose={() => handleAfterClose('Modal 2')}
      >
        <div className={styles.modalContent}>
          <h2>🎬 Custom Animation Modal</h2>
          <p>
            Modal này có closeTimeoutMS=300ms để animation đóng mượt mà hơn.
          </p>
          <p>
            <strong>Mở DevTools Console</strong> để xem callback onAfterOpen và
            onAfterClose được gọi!
          </p>
          <button
            className={styles.btnClose}
            onClick={() => setModal2Open(false)}
          >
            Đóng Modal
          </button>
        </div>
      </Modal>

      {/* Modal 3: No Overlay Close */}
      <Modal
        isOpen={modal3Open}
        onRequestClose={() => setModal3Open(false)}
        shouldCloseOnOverlayClick={false}
        closeTimeoutMS={300}
      >
        <div className={styles.modalContent}>
          <h2>🚫 Không đóng khi click overlay</h2>
          <p>
            Modal này có shouldCloseOnOverlayClick=false
          </p>
          <p>
            <strong>Thử click ra ngoài overlay</strong> - modal sẽ không đóng!
          </p>
          <p>Bạn chỉ có thể đóng bằng:</p>
          <ul>
            <li>✅ Click nút đóng bên dưới</li>
            <li>✅ Nhấn phím ESC</li>
          </ul>
          <button
            className={styles.btnClose}
            onClick={() => setModal3Open(false)}
          >
            Đóng Modal
          </button>
        </div>
      </Modal>

      {/* Modal 4: No ESC Close */}
      <Modal
        isOpen={modal4Open}
        onRequestClose={() => setModal4Open(false)}
        shouldCloseOnEsc={false}
        closeTimeoutMS={300}
      >
        <div className={styles.modalContent}>
          <h2>⌨️ Không đóng khi nhấn ESC</h2>
          <p>
            Modal này có shouldCloseOnEsc=false
          </p>
          <p>
            <strong>Thử nhấn phím ESC</strong> - modal sẽ không đóng!
          </p>
          <p>Bạn chỉ có thể đóng bằng:</p>
          <ul>
            <li>✅ Click nút đóng bên dưới</li>
            <li>✅ Click ra ngoài overlay</li>
          </ul>
          <button
            className={styles.btnClose}
            onClick={() => setModal4Open(false)}
          >
            Đóng Modal
          </button>
        </div>
      </Modal>

      {/* Modal 5: Custom Styling */}
      <Modal
        isOpen={modal5Open}
        onRequestClose={() => setModal5Open(false)}
        className={styles.customModal}
        overlayClassName={styles.customOverlay}
        closeTimeoutMS={300}
      >
        <div className={styles.modalContent}>
          <div className={styles.customHeader}>
            <h2>🎨 Custom Styled Modal</h2>
            <button
              className={styles.closeIcon}
              onClick={() => setModal5Open(false)}
            >
              ✕
            </button>
          </div>
          <p>
            Modal này sử dụng custom className để override styles mặc định.
          </p>
          <div className={styles.customContent}>
            <div className={styles.infoBox}>
              <span className={styles.infoIcon}>💡</span>
              <div>
                <h4>Tip</h4>
                <p>Bạn có thể tùy chỉnh hoàn toàn giao diện modal</p>
              </div>
            </div>
            <div className={styles.infoBox}>
              <span className={styles.infoIcon}>🎯</span>
              <div>
                <h4>Flexible</h4>
                <p>Dễ dàng thay đổi màu sắc, kích thước, animation</p>
              </div>
            </div>
          </div>
          <button
            className={`${styles.btnClose} ${styles.btnCustom}`}
            onClick={() => setModal5Open(false)}
          >
            Hoàn tất
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default ModalDemo;