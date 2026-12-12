import { type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence } from "framer-motion";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import HomePage from "./pages/Home.page";
import Header from "./components/shared/header/Header";
import WorkPage from "./pages/Work.Project";
import CustomCursor from "./components/shared/CustomCursor";
import ViewTransition from "./components/shared/ViewTransition";
import Fire from "./components/Fire";
import EduHire from "./components/Eduhire";
import Finora from "./components/Finora";
import SelectedWork from "./pages/Selected.Page";
import FoodSafety from "./components/Food";
import AboutPage from "./pages/About.page";
import VolvoPartnerConnect from "./components/Volvo";
import Car3DDesign from "./components/Car3D";
import AdvitiixPlatform from "./components/Advitiix";
import ModelPipeline from "./components/ModelPipeline";
import Audire from "./components/Audire";
import LateRides from "./components/LateRides";

type DocWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleTransitionClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }

    const anchor = (e.target as HTMLElement | null)?.closest("a");
    if (!anchor) return;
    if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

    const href = anchor.getAttribute("href");
    if (!href || !href.startsWith("/")) return;

    const targetUrl = new URL(href, window.location.origin);
    const nextPath = `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`;
    const currentPath = `${location.pathname}${location.search}${location.hash}`;
    if (nextPath === currentPath) return;

    const doc = document as DocWithViewTransition;
    if (typeof doc.startViewTransition === "function") {
      e.preventDefault();
      doc.startViewTransition(() => {
        flushSync(() => {
          navigate(nextPath);
        });
      });
    }
  };

  return (
    <div onClickCapture={handleTransitionClick}>
      <CustomCursor />
      <Header />
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          if (!location.hash) {
            window.scrollTo(0, 0);
          }
        }}>
        <ViewTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/selected-work" element={<SelectedWork />} />
            <Route path="/late-rides" element={<LateRides />} />
            <Route path="/volvo" element={<VolvoPartnerConnect />} />
            <Route path="/car-3d" element={<Car3DDesign />} />
            <Route path="/advitiix" element={<AdvitiixPlatform />} />
            <Route path="/model-pipeline" element={<ModelPipeline />} />
            <Route path="/fire" element={<Fire />} />
            <Route path="/eduhire" element={<EduHire />} />
            <Route path="/finora" element={<Finora />} />
            <Route path="/food" element={<FoodSafety />} />
            <Route path="/audire" element={<Audire />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </ViewTransition>
      </AnimatePresence>
    </div>
  );
}

export default App;
