import { useState, useEffect } from "react";
import { Layout } from "antd";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import Portfolio from "../components/Portfolio";
import { ContactModalProvider } from "../context/ContactModalContext";

const { Content, Header: AntHeader, Footer: AntFooter } = Layout;

const SECTION_IDS = ["hero", "about", "skills", "expertise", "projects", "experience"];

const AppLayout = () => {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const current = SECTION_IDS.find((section) => {
        const element = document.getElementById(section);
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (current) setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <ContactModalProvider>
      <Layout className="min-h-screen bg-[#0a0f1e] !overflow-visible">
        <AntHeader className="bg-[#0a0f1e] !p-0 sticky top-0 z-50 h-20 !overflow-visible">
          <Header activeSection={activeSection} />
        </AntHeader>

        <Content className="pt-4 sm:pt-8 bg-[#0a0f1e] !overflow-visible">
          <Portfolio />
        </Content>

        <AntFooter className="bg-[#0a0f1e]">
          <Footer />
        </AntFooter>
      </Layout>
    </ContactModalProvider>
  );
};

export default AppLayout;
