
import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Slider from "./components/Slider/Slider";
import DraggableIcon from "./components/DraggableIcon/DraggableIcon";
import Mobile from "./components/Mobil/Mobile";
import LoanCalculator from "./components/LoanCalculator/LoanCalculator";
import CardOffers from "./components/CardOffers/CardOffers";
import ServiceOffers from "./components/ServiceOffers/ServiceOffers.tsx";
import Xeberler from "./components/Xeberler/Xeberler.tsx";

import BirBankLogo from "./assets/img/birbank_logo2.png";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  document.body.style.overflow = "hidden";

  const timer = setTimeout(() => {
    setLoading(false);
    document.body.style.overflow = "auto";
  }, 3000);

  return () => {
    clearTimeout(timer);
    document.body.style.overflow = "auto";
  };
}, []);

  return (
    <>
      {loading && (
        <div className="loading-screen">
          <div className="loading-logo">
            <img src={BirBankLogo} alt="Birbank logo" />
            <span>BirBank</span>
          </div>
        </div>
      )}

      <div className={`main ${loading ? "page-hidden" : "page-visible"}`}>
        <div className="line-width-div">
          <DraggableIcon />
          <Navbar />
          <Slider />
          <Mobile />
          <LoanCalculator />
          <CardOffers />
          <ServiceOffers />
          <Xeberler />
        </div>
      </div>
    </>
  );
}

export default App;
