import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const educationData = [
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Jahangirnagar University',
    period: '2018 - 2022',
    details:
      'Focused on software development, data structures, algorithms, and web technologies. Completed multiple projects involving MERN stack.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Dhaka College',
    period: '2016 - 2018',
    details:
      'Science group with a focus on Mathematics, Physics, and Computer Science.',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Example High School',
    period: '2014 - 2016',
    details:
      'Completed with distinction in Science group, participated in programming contests and science fairs.',
  },
];

const Education = () => {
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

  // Ripple effect for timeline dots
  const handleDotClick = e => {
    const dot = e.currentTarget;
    const ripple = document.createElement('span');
    const diameter = Math.max(dot.clientWidth, dot.clientHeight);
    const radius = diameter / 2;
    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${radius}px`;
    ripple.style.top = `${radius}px`;
    ripple.classList.add(
      'absolute',
      'bg-teal-400/30',
      'rounded-full',
      'animate-ripple'
    );
    dot.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  // Animation variants for section and cards
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: index => (index % 2 === 0 ? -60 : 60) },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section
      id="education"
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
        className="container mx-auto max-w-4xl relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <motion.h2
          className="text-4xl font-bold mb-12 text-center md:text-left bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 drop-shadow-[0_2px_2px_rgba(0,255,255,0.5)]"
          variants={contentVariants}
        >
          Education
        </motion.h2>

        <div className="relative ml-6 md:ml-12">
          {/* Animated Timeline Border */}
          <motion.div
            className="absolute top-0 left-0 w-1 bg-gradient-to-b from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400"
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />

          {educationData.map(
            ({ degree, institution, period, details }, index) => (
              <Tilt key={index} tiltReverse scale={1.02} transitionSpeed={2500}>
                <motion.div
                  className="mb-12 ml-8 md:ml-16 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-lg shadow-lg p-6 cursor-pointer group hover:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition-all duration-300"
                  variants={cardVariants}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {/* Timeline Dot with Pulse and Ripple */}
                  <motion.span
                    className="absolute -left-11 top-8 w-6 h-6 rounded-full bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 border-4 border-white dark:border-gray-900 relative overflow-hidden"
                    whileHover={{
                      scale: 1.2,
                      boxShadow: '0 0 10px rgba(0, 255, 255, 0.7)',
                    }}
                    onClick={handleDotClick}
                  >
                    <motion.div
                      className="absolute inset-0 bg-teal-400/50 rounded-full"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.span>

                  <motion.h3
                    className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 mb-2"
                    variants={contentVariants}
                  >
                    {degree}
                  </motion.h3>
                  <motion.p
                    className="text-gray-700 dark:text-gray-300 font-medium mb-1"
                    variants={contentVariants}
                  >
                    {institution}
                  </motion.p>
                  <motion.span
                    className="text-sm text-gray-500 dark:text-gray-400"
                    variants={contentVariants}
                  >
                    {period}
                  </motion.span>
                  <motion.p
                    className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed"
                    variants={contentVariants}
                  >
                    {details}
                  </motion.p>

                  {/* Particle effect on hover */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    whileHover={{ opacity: 1 }}
                    initial={{ opacity: 0 }}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-teal-400/50 rounded-full blur-sm"
                        initial={{
                          opacity: 0,
                          scale: 0,
                          x: Math.random() * 20 - 10,
                          y: Math.random() * 20 - 10,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                          x: 0,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          delay: Math.random() * 0.5,
                        }}
                        style={{ left: '50%', top: '50%' }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              </Tilt>
            )
          )}
        </div>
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

export default Education;
