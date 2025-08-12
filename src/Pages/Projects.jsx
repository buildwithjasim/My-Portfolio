import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

const projects = [
  {
    id: 1,
    name: 'EduManage - Education Management Platform',
    description:
      'Full MERN stack education platform with admin, teacher, student roles, dashboards, auth & more.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    image: '/images/edumanage.png',
    demoLink: 'https://edumanagesystem-4e3fe.web.app/',
    codeLink: 'https://github.com/yourusername/edumanage',
  },
  {
    id: 2,
    name: 'DreamStay - Hotel Booking Platform',
    description:
      'Responsive hotel booking with Firebase auth, room filtering, bookings, reviews & payment integration.',
    techStack: ['React', 'Firebase', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    image: '/images/dreamstay.png',
    demoLink: 'https://dreamstay.netlify.app/',
    codeLink: 'https://github.com/yourusername/dreamstay',
  },
  {
    id: 3,
    name: 'Portfolio Website',
    description:
      'Modern portfolio showcasing projects, skills & experience with smooth animations & responsive design.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    image: '/images/portfolio.png',
    demoLink: 'https://yourportfolio.com',
    codeLink: 'https://github.com/yourusername/portfolio',
  },
];

const flipVariants = {
  front: { rotateY: 0, boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)' },
  back: { rotateY: 180, boxShadow: '0 4px 10px rgba(0, 255, 255, 0.5)' },
};

const Projects = () => {
  const [flippedIds, setFlippedIds] = useState([]);

  const toggleFlip = id => {
    setFlippedIds(prev =>
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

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

  // Background particles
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
      background: `hsl(${Math.random() * 60 + 160}, 70%, 60%)`,
      width: `${Math.random() * 4 + 2}px`,
      height: `${Math.random() * 4 + 2}px`,
    },
  }));

  return (
    <section
      id="projects"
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
        className="container mx-auto max-w-6xl relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
        }}
      >
        <motion.h2
          className="text-4xl font-bold mb-12 text-center md:text-left bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 drop-shadow-[0_2px_2px_rgba(0,255,255,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
        >
          Projects
        </motion.h2>

        <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(project => {
            const isFlipped = flippedIds.includes(project.id);

            return (
              <Tilt
                key={project.id}
                tiltReverse
                scale={1.02}
                transitionSpeed={2500}
              >
                <motion.div
                  className="relative w-full h-72 cursor-pointer perspective"
                  onClick={() => toggleFlip(project.id)}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6 }}
                  style={{ perspective: 1000 }}
                >
                  {/* Front Side */}
                  <motion.div
                    className="absolute w-full h-full backface-hidden rounded-lg shadow-lg bg-gray-100 dark:bg-gray-800 overflow-hidden"
                    variants={flipVariants}
                    animate={isFlipped ? 'back' : 'front'}
                    transition={{ duration: 0.6 }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: '0 8px 15px rgba(0, 255, 255, 0.5)',
                    }}
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <h3 className="absolute bottom-0 bg-gradient-to-r from-teal-500 to-indigo-600 bg-opacity-80 text-white text-center py-2 w-full font-semibold">
                      {project.name}
                    </h3>
                    {/* Particle Burst on Flip */}
                    {isFlipped &&
                      Array.from({ length: 5 }).map((_, i) => (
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
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          style={{ left: '50%', top: '50%' }}
                        />
                      ))}
                  </motion.div>

                  {/* Back Side */}
                  <motion.div
                    className="absolute w-full h-full backface-hidden rounded-lg shadow-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg p-6 text-indigo-900 dark:text-indigo-300 overflow-auto border border-teal-500/30"
                    variants={flipVariants}
                    animate={isFlipped ? 'front' : 'back'}
                    transition={{ duration: 0.6 }}
                    style={{ rotateY: 180, backfaceVisibility: 'hidden' }}
                  >
                    <motion.p
                      className="mb-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                    >
                      {project.description}
                    </motion.p>
                    <motion.div
                      className="flex flex-wrap gap-2 mb-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 }}
                    >
                      {project.techStack.map(tech => (
                        <motion.span
                          key={tech}
                          className="bg-indigo-200 dark:bg-indigo-700 px-3 py-1 rounded-full text-sm font-semibold text-indigo-800 dark:text-indigo-200 group-hover:bg-teal-500/50 group-hover:text-white"
                          whileHover={{
                            scale: 1.1,
                            boxShadow: '0 0 5px rgba(0, 255, 255, 0.5)',
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </motion.div>
                    <motion.div
                      className="flex gap-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                    >
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleButtonClick}
                        className="relative overflow-hidden px-4 py-2 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white rounded-lg text-sm font-medium"
                      >
                        Live Demo
                      </a>
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleButtonClick}
                        className="relative overflow-hidden px-4 py-2 border border-teal-500 hover:bg-teal-500 hover:text-white rounded-lg text-sm font-medium"
                      >
                        Source Code
                      </a>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </Tilt>
            );
          })}
        </div>
      </motion.div>

      {/* Inline CSS for ripple effect and gradient animation */}
      <style jsx>{`
        .perspective {
          perspective: 1000px;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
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

export default Projects;
