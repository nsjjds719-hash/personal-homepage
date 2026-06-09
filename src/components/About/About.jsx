import { profile } from "../../data/profile";
import styles from "./About.module.css";

export default function About() {
  return (
    <div className="section-container">
      <h2 className="section-title">关于我</h2>
      <p className="section-subtitle">About Me</p>

      <div className={`${styles.card} glass glass-highlight`}>
        <div className={styles.imageCol}>
          <img
            src={profile.aboutImage}
            alt="About illustration"
            className={styles.illustration}
          />
        </div>
        <div className={styles.textCol}>
          {profile.bio.map((paragraph, i) => (
            <p key={i} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
