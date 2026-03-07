import { useEffect } from "react";
import useDark from "../customhooks/useDark";
import { GlobalStyles, Divider } from "./helpers";
import Header from "./Header";
import Banner from "./Banner";
import AboutMe from "./AboutMe";
import Services from "./Services";
import LatestProjects from "./LatestProjects";
import Contact from "./Contact";
import Footer from "./Footer";

export default function Landing() {
  const { dark, toggle } = useDark();

  useEffect(() => {
    document.body.style.background = dark ? "#0a0a12" : "#f0edf8";
    document.documentElement.style.background = dark ? "#0a0a12" : "#f0edf8";
    return () => {
      document.body.style.background = "";
      document.documentElement.style.background = "";
    };
  }, [dark]);

  return (
    <>
      <GlobalStyles dark={dark} />
      <div
        style={{
          minHeight: "100vh",
          background: dark
            ? "#0a0a12"
            : "linear-gradient(160deg, #e8e2f5 0%, #ede8f8 30%, #f3f0fb 60%, #f7f5fd 100%)",
          color: dark ? "#f8f8ff" : "#0a0a12",
          transition: "background .4s, color .4s",
          overflowX: "hidden",
        }}
      >
        <Header dark={dark} toggleTheme={toggle} />

        <Banner dark={dark} />

        <Divider dark={dark} />
        <AboutMe dark={dark} />

        <Divider dark={dark} />
        <Services dark={dark} />

        <Divider dark={dark} />
        <LatestProjects dark={dark} />

        <Divider dark={dark} />
        <Contact dark={dark} />

        <Divider dark={dark} />
        <Footer dark={dark} />
      </div>
    </>
  );
}