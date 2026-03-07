import { useEffect } from "react";
import useDark from "../customhooks/useDark";
import useLanguage from "../customhooks/useLanguage";
import { GlobalStyles, Divider } from "./helpers";
import Header from "./Header";
import Banner from "./Banner";
import AboutMe from "./AboutMe";
import Services from "./Services";
import LatestProjects from "./LatestProjects";
import Contact from "./Contact";
import Footer from "./Footer";

export default function Landing() {
  const { dark, toggle: toggleTheme } = useDark();
  const { t, isRTL, lang, toggleLang } = useLanguage();

  useEffect(() => {
    document.body.style.background = dark ? "#0a0a12" : "#f0edf8";
    document.documentElement.style.background = dark ? "#0a0a12" : "#f0edf8";
    return () => {
      document.body.style.background = "";
      document.documentElement.style.background = "";
    };
  }, [dark]);

  // Load Cairo font lazily only when Arabic is active
  useEffect(() => {
    const id = "arabic-font";
    if (lang === "ar" && !document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap";
      document.head.appendChild(link);
    }
  }, [lang]);

  return (
    <>
      <GlobalStyles dark={dark} isRTL={isRTL} />
      <div
        style={{
          minHeight: "100vh",
          background: dark
            ? "#0a0a12"
            : "linear-gradient(160deg, #e8e2f5 0%, #ede8f8 30%, #f3f0fb 60%, #f7f5fd 100%)",
          color: dark ? "#f8f8ff" : "#0a0a12",
          transition: "background .4s, color .4s",
          overflowX: "hidden",
          direction: isRTL ? "rtl" : "ltr",
          fontFamily: isRTL ? "'Cairo', sans-serif" : "'DM Sans', sans-serif",
        }}
      >
        <Header dark={dark} toggleTheme={toggleTheme} t={t} isRTL={isRTL} lang={lang} toggleLang={toggleLang} />
        <Banner dark={dark} t={t} isRTL={isRTL} />
        <Divider dark={dark} />
        <AboutMe dark={dark} t={t} isRTL={isRTL} />
        <Divider dark={dark} />
        <Services dark={dark} t={t} isRTL={isRTL} />
        <Divider dark={dark} />
        <LatestProjects dark={dark} t={t} isRTL={isRTL} />
        <Divider dark={dark} />
        <Contact dark={dark} t={t} isRTL={isRTL} />
        <Divider dark={dark} />
        <Footer dark={dark} t={t} isRTL={isRTL} />
      </div>
    </>
  );
}