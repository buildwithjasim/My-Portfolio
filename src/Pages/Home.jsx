import React from 'react';
import HeroSection from './Hero';
import Skills from './Skills';
import AboutMe from './About';
import Experience from './Experience';
import Projects from './Projects';
import Education from './Education';
import Contact from './Contact';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutMe></AboutMe>
      <Education></Education>
      <Skills></Skills>
      <Experience></Experience>
      <Projects></Projects>
      <Contact></Contact>
    </>
  );
}
