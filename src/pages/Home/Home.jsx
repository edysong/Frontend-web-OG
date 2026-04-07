import Hero from "../../components/Home/Hero";
import Stats from "../../components/Home/Stats";
import UploadFormula from "../../components/Home/UploadFormula";
import Process from "../../components/Home/Process";
import Recommendations from "../../components/Home/Recommendations";
import CTA from "../../components/Home/CTA";
import Services from "../../components/Home/Services";

function Home() {
  return (
    <div>
      <Hero />
      <Stats />
      <UploadFormula />
      <Process />
      <Recommendations />
      <CTA />
      <Services />
    </div>
  );
}

export default Home;