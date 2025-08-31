import React from "react";
import HeroSection from "../components/HeroSection.jsx";
import About from "../components/About.jsx";
import Qualities from "../components/Qualities.jsx";
import Menu from "../components/Menu.jsx";
import WhoAreWe from "../components/WhoAreWe.jsx";
import Team from "../components/Team.jsx";
import Reservation from "../components/Reservation.jsx";
import Footer from "../components/Footer.jsx";
import SideMenu from "../Components/SideMenu.jsx";
// import MenuSection from "../components/MenuSEction.jsx";

const Home = () => {
  return (
    <>
      <HeroSection />
      {/* <MenuSection/> */}
      <About />
      <Qualities />
      <Menu />
      <WhoAreWe />
      <Team />
      <Reservation />
      <Footer />
      <SideMenu/>
    </>
  );
};

export default Home;
