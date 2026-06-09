import { useEffect, useState } from "react";
import { FiChevronLeft, FiUser, FiCpu, FiFolder, FiMail } from "react-icons/fi";
import About from "../About/About";
import Skills from "../Skills/Skills";
import Projects from "../Projects/Projects";
import Contact from "../Contact/Contact";
import { profile } from "../../data/profile";
import styles from "./DetailView.module.css";

const pages = {
  hero: {
    title: "个人简介",
    icon: FiUser,
    color: "#0071e3",
    tint: "rgba(0, 113, 227, 0.06)",
    component: About,
  },
  skills: {
    title: "技能专长",
    icon: FiCpu,
    color: "#af52de",
    tint: "rgba(175, 82, 222, 0.06)",
    component: Skills,
  },
  projects: {
    title: "项目展示",
    icon: FiFolder,
    color: "#34c759",
    tint: "rgba(52, 199, 89, 0.06)",
    component: Projects,
  },
  contact: {
    title: "联系方式",
    icon: FiMail,
    color: "#ff9500",
    tint: "rgba(255, 149, 0, 0.06)",
    component: Contact,
  },
};

export default function DetailView({ pageId, onBack }) {
  const [exiting, setExiting] = useState(false);
  const page = pages[pageId];
  const Content = page?.component;

  const handleBack = () => {
    setExiting(true);
    setTimeout(() => {
      onBack();
    }, 250);
  };

  useEffect(() => {
    setExiting(false);
  }, [pageId]);

  if (!page || !Content) return null;

  const Icon = page.icon;

  return (
    <div
      className={`${styles.detail} ${exiting ? styles.exiting : styles.entering}`}
    >
      {/* iOS-style nav bar */}
      <nav className={`${styles.nav} glass-strong`}>
        <div className={styles.navInner}>
          <button className={styles.backBtn} onClick={handleBack}>
            <FiChevronLeft size={22} />
            <span>返回</span>
          </button>
          <div className={styles.navTitle}>
            <span
              className={styles.navIcon}
              style={{ color: page.color, background: page.tint }}
            >
              <Icon size={16} />
            </span>
            <span className={styles.navLabel}>{page.title}</span>
          </div>
          <div className={styles.navSpacer} />
        </div>
      </nav>

      {/* Content */}
      <div className={styles.content}>
        <Content />
      </div>
    </div>
  );
}
