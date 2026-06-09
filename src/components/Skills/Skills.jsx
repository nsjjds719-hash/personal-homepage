import { useEffect, useRef } from "react";
import { profile } from "../../data/profile";
import styles from "./Skills.module.css";

const categoryLabels = { frontend: "前端", backend: "后端", tools: "工具" };

function RingProgress({ level, name, delay }) {
  const ringRef = useRef(null);
  const r = 36;
  const circ = 2 * Math.PI * r;
  const off = circ - (level / 100) * circ;

  useEffect(() => {
    const el = ringRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      el.style.strokeDashoffset = off;
    }, delay + 50);
    return () => clearTimeout(timer);
  }, [off, delay]);

  return (
    <div className={styles.ring}>
      <svg viewBox="0 0 88 88" className={styles.svg}>
        <circle cx="44" cy="44" r={r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="5" />
        <circle
          ref={ringRef}
          cx="44" cy="44" r={r} fill="none" stroke="url(#rg)" strokeWidth="5"
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ}
          style={{
            transition: `stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
          }}
          className={styles.ringFill}
        />
        <defs>
          <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0071e3" />
            <stop offset="100%" stopColor="#5ac8fa" />
          </linearGradient>
        </defs>
      </svg>
      <div className={styles.ringLabel}>
        <span className={styles.ringPct}>{level}%</span>
        <span className={styles.ringName}>{name}</span>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <div className="section-container">
      <h2 className="section-title">技能专长</h2>
      <p className="section-subtitle">Skills & Technologies</p>
      {Object.entries(profile.skills).map(([cat, items]) => (
        <div key={cat} className={styles.cat}>
          <h3 className={styles.catTitle}>{categoryLabels[cat] || cat}</h3>
          <div className={styles.grid}>
            {items.map((s, i) => (
              <RingProgress key={s.name} name={s.name} level={s.level} delay={i * 100} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
