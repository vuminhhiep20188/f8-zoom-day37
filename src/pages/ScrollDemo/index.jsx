import GoToTop from '../../components/GoToTop';
import styles from './ScrollDemo.module.scss';

function ScrollDemo() {
  return (
    <div className={styles.scrollDemo}>
      <h1 className={styles.title}>⬆️ Scroll To Top Demo</h1>
      <p className={styles.subtitle}>
        Cuộn xuống dưới để thấy nút "Go To Top" xuất hiện (sau 300px)
      </p>

      <div className={styles.content}>
        <section className={styles.section}>
          <h2>📚 Giới thiệu về Component GoToTop</h2>
          <p>
            Component GoToTop là một button floating giúp người dùng nhanh chóng
            quay lại đầu trang khi đã scroll xuống xa. Đây là một tính năng UX
            phổ biến trên các website có nội dung dài.
          </p>
          <p>
            Component này sử dụng <code>useEffect</code> để lắng nghe sự kiện
            scroll và tự động hiển thị/ẩn button dựa trên vị trí scroll hiện tại.
          </p>
        </section>

        <section className={styles.section}>
          <h2>🎯 Tính năng chính</h2>
          <ul>
            <li>
              <strong>Scroll Detection:</strong> Sử dụng window.addEventListener
              để lắng nghe event scroll
            </li>
            <li>
              <strong>Show/Hide Logic:</strong> Hiển thị button khi scroll ≥
              300px, ẩn khi scroll &lt; 300px
            </li>
            <li>
              <strong>Smooth Scroll:</strong> Sử dụng window.scrollTo với
              behavior: 'smooth'
            </li>
            <li>
              <strong>Memory Management:</strong> Cleanup event listener khi
              component unmount
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>💻 Code Implementation</h2>
          <div className={styles.codeBlock}>
            <pre>
{`function GoToTop() {
  const [isVisible, setIsVisible] = useState(false);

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
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button onClick={scrollToTop}>
      ⬆️ Go To Top
    </button>
  );
}`}
            </pre>
          </div>
        </section>

        <section className={styles.section}>
          <h2>🔍 Chi tiết kỹ thuật</h2>
          <div className={styles.techDetail}>
            <h3>1. useState cho visibility</h3>
            <p>
              Sử dụng state <code>isVisible</code> để kiểm soát việc hiển thị
              button. Initial value là <code>false</code> vì khi trang mới load,
              scroll position là 0.
            </p>
          </div>

          <div className={styles.techDetail}>
            <h3>2. useEffect cho scroll listener</h3>
            <p>
              useEffect với empty dependency array <code>[]</code> đảm bảo event
              listener chỉ được add một lần khi component mount.
            </p>
            <p>
              <strong>Cleanup function:</strong> Return function trong useEffect
              sẽ được gọi khi component unmount, dùng để remove event listener và
              tránh memory leak.
            </p>
          </div>

          <div className={styles.techDetail}>
            <h3>3. handleScroll function</h3>
            <p>
              Kiểm tra <code>window.scrollY</code> (vị trí scroll hiện tại). Nếu
              ≥ 300px thì show button, ngược lại thì hide.
            </p>
            <p>
              <strong>Performance tip:</strong> Có thể thêm throttle hoặc debounce
              cho handleScroll nếu cần optimize performance trên các trang rất
              dài.
            </p>
          </div>

          <div className={styles.techDetail}>
            <h3>4. scrollToTop function</h3>
            <p>
              Sử dụng <code>window.scrollTo()</code> với option{' '}
              <code>behavior: 'smooth'</code> để tạo hiệu ứng scroll mượt mà thay
              vì jump ngay lên top.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2>⚠️ Best Practices</h2>
          <div className={styles.practiceList}>
            <div className={styles.practice}>
              <span className={styles.practiceIcon}>✅</span>
              <div>
                <h4>Luôn cleanup event listeners</h4>
                <p>
                  Đảm bảo remove listener trong return function của useEffect để
                  tránh memory leak.
                </p>
              </div>
            </div>

            <div className={styles.practice}>
              <span className={styles.practiceIcon}>✅</span>
              <div>
                <h4>Kiểm tra window object</h4>
                <p>
                  Nếu dùng SSR (Server-Side Rendering), cần check window tồn tại
                  trước khi access.
                </p>
              </div>
            </div>

            <div className={styles.practice}>
              <span className={styles.practiceIcon}>✅</span>
              <div>
                <h4>Sử dụng passive listener</h4>
                <p>
                  Có thể thêm option passive: true để improve scroll performance.
                </p>
              </div>
            </div>

            <div className={styles.practice}>
              <span className={styles.practiceIcon}>✅</span>
              <div>
                <h4>Fixed position với z-index</h4>
                <p>
                  Button cần position: fixed và z-index cao để luôn nằm trên các
                  element khác.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>🎨 Styling Tips</h2>
          <ul>
            <li>Sử dụng position: fixed và bottom-right placement</li>
            <li>Border-radius: 50% để tạo button hình tròn</li>
            <li>Box-shadow để tạo depth và làm nổi bật button</li>
            <li>Hover effect: scale hoặc translateY để feedback user interaction</li>
            <li>Transition cho smooth animation khi show/hide</li>
            <li>Responsive: Điều chỉnh size và position cho mobile</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>🚀 Use Cases</h2>
          <div className={styles.useCases}>
            <div className={styles.useCase}>
              <h4>📄 Blog Posts</h4>
              <p>
                Bài viết dài cần button để reader nhanh chóng quay lại đầu trang
                đọc menu hoặc navigation.
              </p>
            </div>

            <div className={styles.useCase}>
              <h4>📱 E-commerce Product Lists</h4>
              <p>
                Danh sách sản phẩm dài, user scroll xuống xem nhiều items và cần
                quay lại top để access filter/search.
              </p>
            </div>

            <div className={styles.useCase}>
              <h4>📚 Documentation Pages</h4>
              <p>
                Trang tài liệu kỹ thuật dài, user cần di chuyển giữa các section
                và quay lại table of contents.
              </p>
            </div>

            <div className={styles.useCase}>
              <h4>🎬 Social Media Feeds</h4>
              <p>
                Infinite scroll feeds, user scroll xuống rất xa và muốn quay lại
                top để xem nội dung mới.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>📝 Lorem Ipsum - Scroll Test Content</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
            minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
            dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
            proident, sunt in culpa qui officia deserunt mollit anim id est
            laborum.
          </p>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
            ab illo inventore veritatis et quasi architecto beatae vitae dicta
            sunt explicabo.
          </p>
          <p>
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
            fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem
            sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor
            sit amet, consectetur, adipisci velit.
          </p>
          <p>
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium voluptatum deleniti atque corrupti quos dolores
            et quas molestias excepturi sint occaecati cupiditate non provident,
            similique sunt in culpa qui officia deserunt mollitia animi, id est
            laborum et dolorum fuga.
          </p>
          <p>
            Et harum quidem rerum facilis est et expedita distinctio. Nam libero
            tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo
            minus id quod maxime placeat facere possimus, omnis voluptas assumenda
            est, omnis dolor repellendus.
          </p>
          <p>
            Temporibus autem quibusdam et aut officiis debitis aut rerum
            necessitatibus saepe eveniet ut et voluptates repudiandae sint et
            molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente
            delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut
            perferendis doloribus asperiores repellat.
          </p>
        </section>

        <section className={styles.section}>
          <h2>🎉 Kết luận</h2>
          <p>
            Component GoToTop là một ví dụ tuyệt vời để học về event management
            và cleanup trong React. Nó đơn giản nhưng minh họa rất rõ các khái
            niệm quan trọng:
          </p>
          <ul>
            <li>useEffect với event listeners</li>
            <li>Cleanup function để tránh memory leak</li>
            <li>Conditional rendering dựa trên state</li>
            <li>Browser APIs (window.scrollY, window.scrollTo)</li>
          </ul>
          <p>
            <strong>Hãy scroll lên đầu trang bằng button floating!</strong> 🚀
          </p>
        </section>
      </div>

      <GoToTop />
    </div>
  );
}

export default ScrollDemo;