import { useEffect, useRef, useState } from 'react';
import styles from './Modal.module.scss';

function Modal({
  isOpen,
  onAfterOpen,
  onAfterClose,
  onRequestClose,
  closeTimeoutMS = 0,
  overlayClassName = '',
  className = '',
  bodyOpenClassName = 'modal-open',
  htmlOpenClassName = 'modal-open',
  shouldCloseOnOverlayClick = true,
  shouldCloseOnEsc = true,
  children,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const timeoutRef = useRef(null);
  const hasCalledAfterOpen = useRef(false);

  // Handle open/close animations
  useEffect(() => {
    if (isOpen) {
      // Opening
      setIsVisible(true);
      setIsAnimating(true);
      hasCalledAfterOpen.current = false;

      // Add body/html classes
      if (bodyOpenClassName) {
        document.body.classList.add(bodyOpenClassName);
      }
      if (htmlOpenClassName) {
        document.documentElement.classList.add(htmlOpenClassName);
      }

      // Call onAfterOpen after animation
      if (onAfterOpen && !hasCalledAfterOpen.current) {
        timeoutRef.current = setTimeout(() => {
          onAfterOpen();
          hasCalledAfterOpen.current = true;
        }, 50); // Small delay for animation to start
      }
    } else {
      // Closing
      setIsAnimating(false);

      // Wait for animation before hiding
      timeoutRef.current = setTimeout(() => {
        setIsVisible(false);

        // Remove body/html classes
        if (bodyOpenClassName) {
          document.body.classList.remove(bodyOpenClassName);
        }
        if (htmlOpenClassName) {
          document.documentElement.classList.remove(htmlOpenClassName);
        }

        // Call onAfterClose
        if (onAfterClose) {
          onAfterClose();
        }
      }, closeTimeoutMS);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [
    isOpen,
    onAfterOpen,
    onAfterClose,
    closeTimeoutMS,
    bodyOpenClassName,
    htmlOpenClassName,
  ]);

  // Handle ESC key
  useEffect(() => {
    if (!isOpen || !shouldCloseOnEsc) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && onRequestClose) {
        onRequestClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, shouldCloseOnEsc, onRequestClose]);

  // Don't render if not visible
  if (!isVisible) return null;

  // Handle overlay click
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && shouldCloseOnOverlayClick && onRequestClose) {
      onRequestClose();
    }
  };

  return (
    <div
      className={`${styles.overlay} ${overlayClassName} ${
        isAnimating ? styles.overlayOpen : styles.overlayClose
      }`}
      onClick={handleOverlayClick}
    >
      <div
        className={`${styles.modal} ${className} ${
          isAnimating ? styles.modalOpen : styles.modalClose
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export default Modal;