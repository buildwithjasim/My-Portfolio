import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Tilt from 'react-parallax-tilt';

const skills = [
  { name: 'JavaScript (ES6+)', level: 90 },
  { name: 'React.js & Redux', level: 85 },
  { name: 'Node.js & Express', level: 80 },
  { name: 'MongoDB & Mongoose', level: 75 },
  { name: 'Tailwind CSS', level: 80 },
  { name: 'RESTful APIs', level: 85 },
  { name: 'Git & GitHub', level: 90 },
  { name: 'Firebase Authentication', level: 70 },
];

const CircularProgress = ({
  size = 90,
  strokeWidth = 8,
  percentage,
  skillName,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const controls = useAnimation();

  React.useEffect(() => {
    if (inView) {
      controls.start({
        strokeDashoffset: circumference - (percentage / 100) * circumference,
      });
    }
  }, [controls, inView, circumference, percentage]);

  // Ripple effect on click
  const handleClick = e => {
    const circle = e.currentTarget;
    const ripple = document.createElement('span');
    const diameter = Math.max(circle.clientWidth, circle.clientHeight);
    const radius = diameter / 2;
    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${
      e.clientX - circle.getBoundingClientRect().left - radius
    }px`;
    ripple.style.top = `${
      e.clientY - circle.getBoundingClientRect().top - radius
    }px`;
    ripple.classList.add(
      'absolute',
      'bg-teal-400/30',
      'rounded-full',
      'animate-ripple'
    );
    circle.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <Tilt tiltReverse scale={1.02} transitionSpeed={2500}>
      <motion.div
        ref={ref}
        whileHover={{
          scale: 1.1,
          boxShadow: '0 8px 15px rgba(0, 255, 255, 0.5)',
        }}
        className="relative flex flex-col items-center space-y-2 cursor-pointer p-4 rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-teal-500/30"
      >
        <div className="relative" onClick={handleClick}>
          <svg width={size} height={size} className="transform -rotate-90">
            {/* Background Circle */}
            <circle
              stroke="#d1d5db"
              fill="transparent"
              strokeWidth={strokeWidth}
              r={radius}
              cx={size / 2}
              cy={size / 2}
            />
            {/* Animated Gradient Progress Circle */}
            <motion.circle
              stroke="url(#gradient)"
              fill="transparent"
              strokeWidth={strokeWidth}
              r={radius}
              cx={size / 2}
              cy={size / 2}
              strokeDasharray={circumference}
              strokeDashoffset={circumference}
              strokeLinecap="round"
              animate={controls}
              initial={{ strokeDashoffset: circumference }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
            />
            {/* Gradient Definition */}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
            </defs>
          </svg>
          {/* Glowing Effect */}
          <motion.div
            className="absolute inset-0 rounded-full blur-sm bg-gradient-to-r from-teal-500 to-indigo-600 opacity-0"
            whileHover={{ opacity: 0.3 }}
            transition={{ duration: 0.3 }}
          />
          {/* Particle Burst on View */}
          {inView &&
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
                animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], x: 0, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1, repeat: 1 }}
                style={{ left: '50%', top: '50%' }}
              />
            ))}
        </div>
        <motion.div
          className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {skillName}
        </motion.div>
        <motion.div
          className="text-teal-600 dark:text-teal-400 font-bold"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {percentage}%
        </motion.div>
      </motion.div>
    </Tilt>
  );
};

const Skills = () => {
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
      id="skills"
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
        className="container mx-auto max-w-5xl relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, staggerChildren: 0.2 },
          },
        }}
      >
        <motion.h2
          className="text-4xl font-bold mb-12 text-center md:text-left bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 drop-shadow-[0_2px_2px_rgba(0,255,255,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
        >
          Skills & Technologies
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-12 max-w-4xl mx-auto md:mx-0">
          {skills.map(({ name, level }, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <CircularProgress
                skillName={name}
                percentage={level}
                size={90}
                strokeWidth={8}
              />
            </motion.div>
          ))}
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

export default Skills;
