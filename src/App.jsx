import { useState, useCallback } from "react";
import Navbar from "./components/Navbar/Navbar";
import HomeView from "./components/HomeView/HomeView";
import DetailView from "./components/DetailView/DetailView";
import Footer from "./components/Footer/Footer";
import styles from "./App.module.css";

export default function App() {
  const [page, setPage] = useState(null);

  const navigate = useCallback((pageId) => setPage(pageId), []);
  const goBack = useCallback(() => setPage(null), []);

  return (
    <div className={styles.app}>
      {!page && <Navbar />}
      <main className={styles.main}>
        <HomeView onNavigate={navigate} />
      </main>
      {!page && <Footer />}
      {page && <DetailView pageId={page} onBack={goBack} />}
    </div>
  );
}
