import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import Tilt from 'react-parallax-tilt';
import myPhoto from '../assets/myImage.png';

const features = [
  'Expert in MERN Stack Development',
  'Clean & Maintainable Code',
  'Responsive & Modern UI/UX',
  'Team Player & Problem Solver',
  'Continuous Learner & Innovator',
];

const AboutMe = () => {
  // Particle system for background
  const particles = Array.from({ length: 20 }).map(() => ({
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
      background: `hsl(${Math.random() * 60 + 160}, 70%, 60%)`, // Teal/cyan hues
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

  // Animation variants for text content
  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, staggerChildren: 0.2 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="about"
      className="relative py-24 px-6 lg:px-16 bg-gradient-to-r from-indigo-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100 overflow-hidden"
    >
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

      <motion.div
        className="container mx-auto max-w-6xl flex flex-col lg:flex-row items-center gap-16 relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={textVariants}
      >
        {/* Left Side - Text Content in Glassmorphism Card */}
        <motion.div
          className="flex-1 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-teal-500/30"
          variants={childVariants}
        >
          <motion.h2
            className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 drop-shadow-[0_2px_2px_rgba(0,255,255,0.5)]"
            variants={childVariants}
          >
            About Me
          </motion.h2>

          <motion.p
            className="text-lg leading-relaxed mb-6 text-gray-700 dark:text-gray-300"
            variants={childVariants}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            I am a passionate MERN stack developer with experience building
            modern, scalable web applications. I enjoy writing clean,
            maintainable code and constantly learning new technologies to
            improve my skillset.
          </motion.p>
          <motion.p
            className="text-lg leading-relaxed mb-8 text-gray-700 dark:text-gray-300"
            variants={childVariants}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            My goal is to create engaging and user-friendly digital experiences
            that make a positive impact. I am a team player and love
            collaborating on challenging projects.
          </motion.p>

          {/* Features List with Hover Effects */}
          <ul className="mb-8 space-y-3">
            {features.map((feature, idx) => (
              <motion.li
                key={idx}
                className="flex items-center gap-3 text-teal-600 dark:text-teal-400 font-semibold group relative"
                variants={childVariants}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 * idx + 0.6 }}
              >
                <motion.div
                  className="absolute inset-0 bg-teal-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ scale: 1.02 }}
                />
                <FaCheckCircle className="text-xl group-hover:scale-110 group-hover:text-teal-500 transition-transform duration-300" />
                <span className="relative z-10">{feature}</span>
              </motion.li>
            ))}
          </ul>

          {/* Action Buttons with Ripple Effect */}
          <motion.div className="flex flex-wrap gap-4" variants={childVariants}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleButtonClick}
              className="relative overflow-hidden px-6 py-3 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white rounded-lg shadow-lg transition duration-300 hover:shadow-teal-500/50"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={handleButtonClick}
              className="relative overflow-hidden px-6 py-3 border border-teal-500 hover:bg-teal-500 hover:text-white rounded-lg transition duration-300 hover:shadow-teal-500/50"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side - Image with Tilt and Glow */}
        <motion.div
          className="flex-1 flex justify-center"
          variants={childVariants}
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
                src={myPhoto}
                alt="Jasim Uddin"
                className="rounded-2xl shadow-2xl max-w-[350px] w-full object-cover border-4 border-teal-500 dark:border-teal-400"
              />
              <motion.div
                className="absolute inset-0 rounded-2xl border-4 border-teal-500/50 opacity-0"
                whileHover={{ opacity: 0.5 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </Tilt>
        </motion.div>
      </motion.div>

      {/* Inline CSS for ripple effect and gradient animation */}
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
        section {
          background: linear-gradient(90deg, #e0f2fe, #ffffff, #e0f2fe);
          animation: gradientShift 15s ease infinite;
          background-size: 200% 200%;
        }
        .dark section {
          background: linear-gradient(90deg, #1f2937, #111827, #1f2937);
          animation: gradientShift 15s ease infinite;
          background-size: 200% 200%;
        }
        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutMe;
