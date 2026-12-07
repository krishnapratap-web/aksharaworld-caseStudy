import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Overview from "./sections/Overview";
import Challenge from "./sections/Challenge";
import Solution from "./sections/Solution";
import Features from "./sections/Features";
import ProjectShowcase from "./sections/projectShowcase";
import ProjectDetails from "./sections/projectDetails";
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop'
import CTA from './sections/CTA';

const App = () => {
  return (
    <div>
      <ScrollProgress />
      <Navbar/>
      <main>
        <Hero/>
        <ProjectShowcase />
        <Overview />
        <Challenge />
        <Solution />
        <Features />
        <ProjectDetails />
        <CTA/>
      </main>
      <Footer/>
      <BackToTop/>
    </div>
  )
}

export default App