import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Skill from "../components/Skill";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";



const Home = () => {
  return (
    <>
     <Hero></Hero>
     <About></About>
     <Skill></Skill>
     <Projects></Projects>
     <Contact></Contact>
     <Footer></Footer>
    </>
  );
};

export default Home;
