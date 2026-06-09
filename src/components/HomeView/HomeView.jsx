import { useEffect, useState } from "react";
import {
  FiUser,
  FiCpu,
  FiFolder,
  FiMail,
  FiChevronRight,
} from "react-icons/fi";
import { profile } from "../../data/profile";
import styles from "./HomeView.module.css";

const cards = [
  {
    id: "hero",
    icon: FiUser,
    title: "个人简介",
    subtitle: "了解我的背景与故事",
    iconColor: "#0071e3",
    bgTint: "rgba(0, 113, 227, 0.06)",
  },
  {
    id: "skills",
    icon: FiCpu,
    title: "技能专长",
    subtitle: "技术栈与专业能力",
    iconColor: "#af52de",
    bgTint: "rgba(175, 82, 222, 0.06)",
  },
  {
    id: "projects",
    icon: FiFolder,
    title: "项目展示",
    subtitle: "精选作品与案例",
    iconColor: "#34c759",
    bgTint: "rgba(52, 199, 89, 0.06)",
  },
  {
    id: "contact",
    icon: FiMail,
    title: "联系方式",
    subtitle: "期待与你取得联系",
    iconColor: "#ff9500",
    bgTint: "rgba(255, 149, 0, 0.06)",
  },
];

export default function HomeView({ onNavigate }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={styles.home}>
      {/* Liquid glass header */}
      <div className={`${styles.header} glass glass-highlight`}>
        <div className={styles.avatarRow}>
          <div className={styles.avatarWrap}>
            <img
              src={profile.avatar}
              alt={profile.name}
              className={styles.avatar}
            />
          </div>
          <div className={styles.headerText}>
            <h1 className={styles.name}>{profile.name}</h1>
            <p className={styles.title}>{profile.title}</p>
          </div>
        </div>
        <p className={styles.bio}>{profile.subtitle}</p>
      </div>

      {/* Card grid */}
      <div className={styles.grid}>
        {cards.map((card, i) => (
          <button
            key={card.id}
            className={`${styles.card} glass glass-highlight ${
              visible ? styles.visible : ""
            }`}
            style={{
              animationDelay: `${0.1 + i * 0.08}s`,
              "--card-tint": card.bgTint,
            }}
            onClick={() => onNavigate(card.id)}
          >
            <div className={styles.cardTop}>
              <span
                className={styles.cardIcon}
                style={{ color: card.iconColor, background: card.bgTint }}
              >
                <card.icon size={22} />
              </span>
              <FiChevronRight
                size={18}
                className={styles.chevron}
              />
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardSubtitle}>{card.subtitle}</p>
            </div>
            <div
              className={styles.cardGlow}
              style={{
                background: `radial-gradient(circle at 50% 0%, ${card.iconColor}15 0%, transparent 70%)`,
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
