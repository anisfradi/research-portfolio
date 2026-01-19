import React, { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import ParticlesBackground from './components/ParticlesBackground';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experiencee from './components/Experiencee';
// import Experience from './components/Experience';
import Projects from './components/Projects';

import Leadership from './components/Leadership';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Teaching from './components/Teaching';
import ResearchInterests from './components/ResearchInterests';
function App() {
  useEffect(() => {
    // Animation au scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observer tous les éléments avec des classes d'animation
    const animatedElements = document.querySelectorAll('.section-title, .card, .fade-in, .slide-in-left, .slide-in-right, .skill-category, .leadership-card');
    animatedElements.forEach(el => observer.observe(el));

    return () => {
      animatedElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="App">
        <ParticlesBackground />
        <Header />
        <Hero />
        <About />
        <Experiencee />
         < ResearchInterests/>
        {/* <Experience /> */}
        <Projects />
       
        <Teaching />
        <Leadership />
        <Contact />
        <Footer />
       
      </div>
    </ThemeProvider>
  );
}

export default App;