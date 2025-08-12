import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import Tilt from 'react-parallax-tilt';
import { ArrowDownIcon } from '@heroicons/react/24/solid';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import myImage from '../assets/myImage.png';

const HeroSection = () => {
  // Enhanced particle system with varied sizes and colors
  const particles = Array.from({ length: 30 }).map(() => ({
    initial: { opacity: 0, scale: 0 },
    animate: { opacity: [0, 1, 0], scale: [0, Math.random() * 1.5 + 0.5, 0] },
    transition: {
      duration: Math.random() * 3 + 2,
      repeat: Infinity,
      delay: Math.random() * 2,
    },
    style: {
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      background: `hsl(${Math.random() * 60 + 160}, 70%, 60%)`, // Varied teal/cyan hues
      width: `${Math.random() * 4 + 2}px`,
      height: `${Math.random() * 4 + 2}px`,
    },
  }));

  // Ripple effect for buttons
  const handleButtonClick = e => {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    const rect = button.getBoundingClientRect();
    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${e.clientX - rect.left - radius}px`;
    ripple.style.top = `${e.clientY - rect.top - radius}px`;
    ripple.classList.add(
      'absolute',
      'bg-white/30',
      'rounded-full',
      'animate-ripple'
    );
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <section className="relative bg-gradient-to-br from-white to-teal-50 dark:from-gray-900 dark:to-teal-900/30 text-gray-900 dark:text-gray-100 py-24 px-6 lg:px-16 transition-colors duration-300 overflow-hidden">
      {/* Background Particles */}
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-sm"
          initial={particle.initial}
          animate={particle.animate}
          transition={particle.transition}
          style={particle.style}
        />
      ))}

      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
        {/* Left Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.3 },
            },
          }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.h1
            variants={{
              hidden: { opacity: 0, x: -40 },
              visible: { opacity: 1, x: 0 },
            }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 drop-shadow-[0_2px_2px_rgba(0,255,255,0.5)]"
          >
            Hi, I'm Jasim Uddin
          </motion.h1>

          <motion.h2
            variants={{
              hidden: { opacity: 0, x: -40 },
              visible: { opacity: 1, x: 0 },
            }}
            className="text-2xl md:text-4xl font-bold mb-6 min-h-[56px]"
          >
            <Typewriter
              words={[
                'MERN Stack Developer',
                'React.js Enthusiast',
                'Node.js Backend Developer',
                'Fullstack Web Developer',
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </motion.h2>

          <motion.p
            variants={{
              hidden: { opacity: 0, x: -40 },
              visible: { opacity: 1, x: 0 },
            }}
            className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-lg mx-auto lg:mx-0"
          >
            I specialize in building modern, scalable, and user-friendly web
            applications with a focus on clean code and stunning UI/UX.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: -40 },
              visible: { opacity: 1, x: 0 },
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
          >
            <a
              href="#projects"
              onClick={handleButtonClick}
              className="relative overflow-hidden px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg shadow-lg transition duration-300 hover:shadow-teal-500/50 hover:scale-105"
            >
              View My Work
            </a>
            <a
              href="#contact"
              onClick={handleButtonClick}
              className="relative overflow-hidden px-6 py-3 border border-teal-500 hover:bg-teal-500 hover:text-white rounded-lg transition duration-300 hover:shadow-teal-500/50 hover:scale-105"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex justify-center lg:justify-start gap-6"
          >
            <motion.a
              href="https://linkedin.com/in/yourprofile"
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="relative group"
            >
              <FaLinkedin className="w-8 h-8 text-teal-500 hover:text-teal-600" />
              <span className="absolute hidden group-hover:block text-sm bg-teal-500 text-white px-2 py-1 rounded -top-8 left-1/2 -translate-x-1/2">
                LinkedIn
              </span>
            </motion.a>
            <motion.a
              href="https://github.com/yourusername"
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="relative group"
            >
              <FaGithub className="w-8 h-8 text-teal-500 hover:text-teal-600" />
              <span className="absolute hidden group-hover:block text-sm bg-teal-500 text-white px-2 py-1 rounded -top-8 left-1/2 -translate-x-1/2">
                GitHub
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Content - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex-1 flex justify-center lg:justify-end"
        >
          <Tilt tiltReverse scale={1.05} transitionSpeed={2500}>
            <motion.div
              whileHover={{
                boxShadow: '0 0 20px rgba(0, 255, 255, 0.7)',
                rotate: 5,
              }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <img
                src={myImage}
                alt="Jasim Uddin"
                className="w-64 md:w-80 lg:w-[400px] rounded-full border-4 border-teal-500 shadow-2xl transition duration-300"
              />
              {/* Glowing effect overlay */}
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-teal-500/50 opacity-0"
                whileHover={{ opacity: 0.5 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </Tilt>
        </motion.div>
      </div>

      {/* Scroll Down Arrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <a href="#about" className="animate-bounce">
          <ArrowDownIcon className="w-8 h-8 text-teal-500" />
        </a>
      </motion.div>

      {/* Inline CSS for ripple effect */}
      <style jsx>{`
        .animate-ripple {
          transform: scale(0);
          animation: ripple 600ms linear;
          pointer-events: none;
        }
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
