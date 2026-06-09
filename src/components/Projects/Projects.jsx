import { profile } from "../../data/profile";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <div className="section-container">
      <h2 className="section-title">项目展示</h2>
      <p className="section-subtitle">Featured Projects</p>
      <div className={styles.grid}>
        {profile.projects.map((p) => (
          <a key={p.name} href={p.link} target="_blank" rel="noopener noreferrer" className={`${styles.card} glass glass-highlight`}>
            <div className={styles.imgWrap}>
              <img src={p.image} alt={p.name} className={styles.img} />
            </div>
            <div className={styles.body}>
              <h3 className={styles.prjName}>{p.name}</h3>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.tags}>
                {p.tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
