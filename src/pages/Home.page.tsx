import Hero from "../components/Hero";
import SelectedWorks from "../components/SelectedWorks";
import Services from "../components/Services";
import Footer from "../components/shared/Footer/Footer";

export default function HomePage() {
  return (
    <main
      id="portfolio-main"
      className="min-h-screen pb-20 md:pb-0 editorial-page-bg text-[#0d0d0d] transition-colors duration-300 dark:text-[#f0eeea] font-sans selection:bg-[#0d0d0d] selection:text-[#f0eeea] dark:selection:bg-[#f0eeea] dark:selection:text-[#0b0b0b]">
      <Hero />
      <SelectedWorks />
      <Services />
      <Footer />
    </main>
  );
}
