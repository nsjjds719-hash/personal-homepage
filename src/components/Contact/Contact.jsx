import { useState } from "react";
import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiCopy } from "react-icons/fi";
import { profile } from "../../data/profile";
import styles from "./Contact.module.css";

const icons = { github: FiGithub, twitter: FiTwitter, linkedin: FiLinkedin, email: FiMail };
const labels = { github: "GitHub", twitter: "Twitter", linkedin: "LinkedIn", email: "Email" };

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(profile.social.email); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="section-container">
      <h2 className="section-title">联系我</h2>
      <p className="section-subtitle">Get in Touch</p>
      <div className={styles.links}>
        {Object.entries(profile.social).map(([k, url]) => {
          const Icon = icons[k]; if (!Icon) return null;
          const isEmail = k === "email";
          return (
            <div key={k} className={styles.row}>
              <a href={isEmail ? `mailto:${url}` : url} target={!isEmail ? "_blank" : undefined} rel="noopener noreferrer" className={`${styles.card} glass`}>
                <span className={styles.iconWrap}><Icon size={22} /></span>
                <span className={styles.label}>{labels[k]}</span>
                <span className={styles.url}>{url}</span>
              </a>
              {isEmail && (
                <button className={styles.copyBtn} onClick={copy}><FiCopy size={15} />{copied && <span className={styles.copied}>已复制</span>}</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
