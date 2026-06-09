import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={`${styles.nav} glass-strong`}>
      <div className={styles.inner}>
        <span className={styles.logo}>Portfolio</span>
      </div>
    </nav>
  );
}
