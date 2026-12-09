import { useCallback, useState } from "react";
import BubbleMenu from "./components/BubbleMenu";
import Hero from "./components/Hero";
import FeaturedWork from "./components/FeaturedWork";
import CaseStudy from "./components/CaseStudy";
import LoadingScreen from "./components/LoadingScreen";
import ToolsLoop from "./components/ToolsLoop";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./components/icons";
import { About, Contact, Footer } from "./components/Sections";
import { useRoute, useRouteScroll } from "./lib/router";
import { BUBBLE_MENU_ITEMS, LINKS } from "./site";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: LINKS.github,
    icon: <GitHubIcon className="h-[18px] w-[18px] md:h-[22px] md:w-[22px]" />,
    external: true,
  },
  {
    label: "LinkedIn",
    href: LINKS.linkedin,
    icon: <LinkedInIcon className="h-[18px] w-[18px] md:h-[22px] md:w-[22px]" />,
    external: true,
  },
  {
    label: "Email",
    href: LINKS.email,
    icon: <MailIcon className="h-[18px] w-[18px] md:h-[22px] md:w-[22px]" />,
    external: false,
  },
];

export default function App() {
  const route = useRoute();
  useRouteScroll(route);
  const [showLoader, setShowLoader] = useState(true);
  const handleLoaderComplete = useCallback(() => setShowLoader(false), []);

  return (
    <div className="relative min-h-screen bg-paper">
      {showLoader && <LoadingScreen onComplete={handleLoaderComplete} />}
      <div
        id="page-edge"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 md:h-20"
      />
      <BubbleMenu
        className="bubble-menu--portfolio"
        logo={<span className="bubble-wordmark">Priya Manna</span>}
        items={BUBBLE_MENU_ITEMS}
        socialLinks={SOCIAL_LINKS}
        menuBg="#FAFAF8"
        menuContentColor="#0E0E0C"
        useFixedPosition
      />
      {route.name === "caseStudy" ? (
        <CaseStudy slug={route.slug} />
      ) : (
        <>
          <main>
            <div id="top" className="home-reveal">
              <div className="home-reveal__hero">
                <Hero />
              </div>
              <FeaturedWork />
            </div>
            <About />
            <Contact />
            <ToolsLoop />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
