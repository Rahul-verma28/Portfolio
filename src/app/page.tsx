import { Cursor, Loader, Nav } from "@/components/portfolio/Chrome";
import { Hero } from "@/components/portfolio/Hero";
import { Career, Contact, Footer, Garage, Profile, Season, Stats, Trophies } from "@/components/portfolio/Sections";
import { PortfolioEngine } from "@/components/portfolio/PortfolioEngine";

// Server component: every section is rendered to static HTML at build time,
// so search engines get the full content. PortfolioEngine adds the motion.
export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Profile />
        <Stats />
        <Season />
        <Garage />
        <Career />
        <Trophies />
        <Contact />
      </main>
      <Footer />
      <PortfolioEngine />
    </>
  );
}
