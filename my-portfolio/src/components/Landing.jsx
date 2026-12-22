import useDark from "../customhooks/useDark";
import useLanguage from "../customhooks/useLanguage";
import { GlobalStyles, Rule, theme } from "./helpers";
import SideRail from "./SideRail";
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
  const c = theme(dark);

  return (
    <>
      <GlobalStyles dark={dark} />
      <style>{`
        .side-rail { display: none !important; }
        @media (min-width: 1180px) {
          .side-rail { display: flex !important; }
          .main-content { padding-${isRTL ? "right" : "left"}: 240px; }
        }
      `}</style>
      <div
        style={{
          minHeight: "100vh",
          background: c.paper,
          color: c.ink,
          transition: "background .3s, color .3s",
          overflowX: "hidden",
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <SideRail dark={dark} t={t} isRTL={isRTL} />
        <div className="main-content">
          <Header dark={dark} toggleTheme={toggleTheme} t={t} isRTL={isRTL} lang={lang} toggleLang={toggleLang} />
          <Banner dark={dark} t={t} isRTL={isRTL} />
          <Rule dark={dark} />
          <AboutMe dark={dark} t={t} isRTL={isRTL} />
          <Rule dark={dark} />
          <Services dark={dark} t={t} isRTL={isRTL} />
          <Rule dark={dark} />
          <LatestProjects dark={dark} t={t} isRTL={isRTL} />
          <Rule dark={dark} />
          <Contact dark={dark} t={t} isRTL={isRTL} />
          <Rule dark={dark} />
          <Footer dark={dark} t={t} isRTL={isRTL} />
        </div>
      </div>
    </>
  );
}
