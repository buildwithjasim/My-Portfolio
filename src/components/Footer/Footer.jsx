import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import Tilt from 'react-parallax-tilt';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Handle newsletter subscription
  const handleSubscribe = e => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email is invalid');
      return;
    }
    setError('');
    setSuccess(true);
    setEmail('');
    setTimeout(() => setSuccess(false), 3000); // Reset success message after 3s
  };

  // Ripple effect for button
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
      'bg-cyan-300/30',
      'rounded-full',
      'animate-ripple'
    ); // Brighter ripple for dark mode
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  // Background particles (brighter for dark mode)
  const particles = Array.from({ length: 20 }).map(() => ({
    initial: { opacity: 0, scale: 0 },
    animate: { opacity: [0, 0.8, 0], scale: [0, Math.random() * 1.5 + 0.5, 0] }, // Increased opacity
    transition: {
      duration: Math.random() * 3 + 2,
      repeat: Infinity,
      delay: Math.random() * 2,
    },
    style: {
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      background: `hsl(${Math.random() * 60 + 160}, 80%, 70%)`, // Brighter teal/cyan hues
      boxShadow: '0 0 5px rgba(0, 255, 255, 0.5)', // Added glow
      width: `${Math.random() * 4 + 2}px`,
      height: `${Math.random() * 4 + 2}px`,
    },
  }));

  // Animation variants
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // Navigation links
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  // Social links
  const socialLinks = [
    {
      icon: FaGithub,
      href: 'https://github.com/yourusername',
      label: 'GitHub',
    },
    {
      icon: FaLinkedin,
      href: 'https://linkedin.com/in/yourusername',
      label: 'LinkedIn',
    },
    {
      icon: FaTwitter,
      href: 'https://twitter.com/yourusername',
      label: 'Twitter',
    },
  ];

  return (
    <footer className="relative py-12 px-6 lg:px-16 bg-gradient-to-r from-indigo-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 text-gray-900 dark:text-gray-100 overflow-hidden">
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
        variants={sectionVariants}
      >
        {/* Footer Heading */}
        <motion.h2
          className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 drop-shadow-[0_2px_2px_rgba(0,255,255,0.7)]"
          variants={childVariants}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
        >
          Jasim Uddin
        </motion.h2>

        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Navigation Links */}
          <motion.div className="space-y-4" variants={childVariants}>
            <h3 className="text-xl font-semibold text-teal-600 dark:text-teal-300">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  className="relative group"
                  variants={childVariants}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-700 dark:text-gray-100 hover:text-teal-500 dark:hover:text-teal-300 font-medium"
                  >
                    {link.name}
                  </a>
                  <motion.span
                    className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 rounded-full shadow-[0_0_5px_rgba(0,255,255,0.7)]"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ width: '100%', transformOrigin: 'left' }}
                  />
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter Subscription */}
          <motion.div className="space-y-4" variants={childVariants}>
            <h3 className="text-xl font-semibold text-teal-600 dark:text-teal-300">
              Stay Updated
            </h3>
            <form
              onSubmit={handleSubscribe}
              className="space-y-4 bg-white/80 dark:bg-gray-800/90 backdrop-blur-xl p-6 rounded-xl border border-teal-500/30 dark:border-teal-400/50"
            >
              <motion.input
                type="email"
                value={email}
                onChange={e => {
                  setEmail(e.target.value);
                  setError('');
                }}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-md border bg-transparent focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-900/50 dark:border-teal-400/50 dark:text-gray-100"
                whileFocus={{ boxShadow: '0 0 10px rgba(0, 255, 255, 0.7)' }}
                transition={{ duration: 0.3 }}
                disabled={success}
              />
              {error && (
                <motion.p
                  className="text-red-400 text-sm"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
                >
                  {error}
                </motion.p>
              )}
              {success && (
                <motion.p
                  className="text-teal-300 text-sm"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
                >
                  Subscribed successfully!
                </motion.p>
              )}
              <motion.button
                type="submit"
                className="relative overflow-hidden w-full bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 hover:from-teal-600 hover:to-indigo-500 text-white py-3 rounded-md font-semibold transition-colors duration-300"
                onClick={handleButtonClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={success}
              >
                Subscribe
              </motion.button>
              {/* Particle Burst on Subscribe */}
              {success &&
                Array.from({ length: 10 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-cyan-300/50 rounded-full blur-sm shadow-[0_0_5px_rgba(0,255,255,0.7)]"
                    initial={{
                      opacity: 0,
                      scale: 0,
                      x: Math.random() * 50 - 25,
                      y: Math.random() * 50 - 25,
                    }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                      x: 0,
                      y: 0,
                    }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    style={{ left: '50%', top: '50%' }}
                  />
                ))}
            </form>
          </motion.div>

          {/* Social Links */}
          <motion.div className="space-y-4" variants={childVariants}>
            <h3 className="text-xl font-semibold text-teal-600 dark:text-teal-300">
              Connect with Me
            </h3>
            <div className="flex space-x-6 text-teal-600 dark:text-teal-300 text-3xl">
              {socialLinks.map(({ icon: Icon, href, label }, index) => (
                <Tilt
                  key={label}
                  tiltReverse
                  scale={1.1}
                  transitionSpeed={2500}
                >
                  <motion.a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="relative group"
                    whileHover={{
                      scale: 1.2,
                      rotate: 360,
                      boxShadow: '0 0 10px rgba(0, 255, 255, 0.7)',
                    }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Icon className="text-teal-600 dark:text-teal-300 hover:text-teal-500 dark:hover:text-cyan-300 transition-colors" />
                    <motion.span
                      className="absolute hidden group-hover:block text-sm bg-teal-500 dark:bg-teal-400 text-white dark:text-gray-900 px-2 py-1 rounded -top-8 left-1/2 -translate-x-1/2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {label}
                    </motion.span>
                    {/* Particle Burst on Hover */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      whileHover={{ opacity: 1 }}
                      initial={{ opacity: 0 }}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-cyan-300/50 rounded-full blur-sm shadow-[0_0_5px_rgba(0,255,255,0.7)]"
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
                  </motion.a>
                </Tilt>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="h-[2px] bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 my-8 shadow-[0_0_5px_rgba(0,255,255,0.7)]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />

        {/* Copyright Notice */}
        <motion.p
          className="text-center text-gray-700 dark:text-gray-100 text-sm"
          variants={childVariants}
        >
          © {new Date().getFullYear()} Jasim Uddin. All rights reserved.
        </motion.p>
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
        footer {
          background: linear-gradient(90deg, #e0f2fe, #ffffff, #e0f2fe);
          animation: gradientShift 15s ease infinite;
          background-size: 200% 200%;
        }
        .dark footer {
          background: linear-gradient(90deg, #111827, #1f2937, #111827);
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
    </footer>
  );
};

export default Footer;
