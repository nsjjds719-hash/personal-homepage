import { profile } from "../../data/profile";
import styles from "./Footer.module.css";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>{profile.copyright}</p>
        <p className={styles.tagline}>Designed with ❤️</p>
        <button className={styles.backTop} onClick={scrollToTop} aria-label="回到顶部">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 17V3M10 3L4 9M10 3L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </footer>
  );
}
