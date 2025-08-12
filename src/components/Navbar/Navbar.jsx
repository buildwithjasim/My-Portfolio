import { useState, useEffect } from 'react';
import {
  MoonIcon,
  SunIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');
  const [scrollProgress, setScrollProgress] = useState(0); // New: Scroll progress state

  // Theme change
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Scroll detection and progress
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      // Update active link
      const sections = document.querySelectorAll('section');
      sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        if (top >= offset && top < offset + height) {
          setActiveLink(`#${sec.id}`);
        }
      });
      // Calculate scroll progress
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  // Link capsule effect
  const linkHover = {
    rest: { scale: 0, opacity: 0 },
    hover: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
  };

  // Ripple effect for CV button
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

  // Particle effect for links
  const particles = Array.from({ length: 5 }).map(() => ({
    initial: {
      opacity: 0,
      scale: 0,
      x: Math.random() * 20 - 10,
      y: Math.random() * 20 - 10,
    },
    animate: { opacity: [0, 1, 0], scale: [0, 1, 0], x: 0, y: 0 },
    transition: {
      duration: Math.random() * 1 + 0.5,
      repeat: Infinity,
      delay: Math.random() * 1,
    },
  }));

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-xl border-b border-teal-500/30 h-14'
          : 'bg-transparent h-16'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-full">
        {/* Logo with glow effect */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{
            scale: 1.05,
            textShadow: '0 0 10px rgba(0, 255, 255, 0.7)',
          }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-tight"
        >
          Jasim Uddin {/* Updated to match your name */}
        </motion.div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              className="relative group"
            >
              <a
                href={link.href}
                className={`text-slate-700 dark:text-slate-300 font-medium transition-colors ${
                  activeLink === link.href
                    ? 'text-teal-500 dark:text-teal-400'
                    : 'hover:text-teal-500 dark:hover:text-teal-400'
                }`}
              >
                {link.name}
                {/* Particle effect on hover */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  whileHover={{ opacity: 1 }}
                  initial={{ opacity: 0 }}
                >
                  {particles.map((particle, j) => (
                    <motion.div
                      key={j}
                      className="absolute w-1 h-1 bg-teal-400/50 rounded-full blur-sm"
                      initial={particle.initial}
                      animate={particle.animate}
                      transition={particle.transition}
                      style={{ left: '50%', top: '50%' }}
                    />
                  ))}
                </motion.div>
              </a>
              {/* Capsule glow effect */}
              <motion.span
                className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full shadow-[0_0_5px_rgba(0,255,255,0.7)]"
                variants={linkHover}
                initial="rest"
                whileHover="hover"
                animate={activeLink === link.href ? 'hover' : 'rest'}
              />
            </motion.li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle with 3D flip */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{
              rotateY: 180,
              boxShadow: '0 0 10px rgba(0, 255, 255, 0.7)',
            }}
            transition={{ duration: 0.4 }}
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
          >
            {theme === 'dark' ? (
              <SunIcon className="w-5 h-5 text-yellow-400" />
            ) : (
              <MoonIcon className="w-5 h-5 text-slate-800" />
            )}
          </motion.button>

          {/* Download CV Button with ripple */}
          <motion.a
            href="/path-to-your-cv.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleButtonClick}
            className="relative overflow-hidden hidden md:inline-block px-4 py-1.5 bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-medium rounded-md hover:from-teal-600 hover:to-indigo-700 transition-colors"
          >
            Download CV
          </motion.a>

          {/* Hamburger */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600"
          >
            {isMenuOpen ? (
              <XMarkIcon className="w-5 h-5 text-slate-800 dark:text-slate-200" />
            ) : (
              <Bars3Icon className="w-5 h-5 text-slate-800 dark:text-slate-200" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu with backdrop blur */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="md:hidden fixed top-14 right-0 w-3/4 h-screen bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-2xl overflow-y-auto"
          >
            <ul className="flex flex-col items-start p-6 space-y-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  className="relative"
                >
                  <a
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-slate-700 dark:text-slate-300 hover:text-teal-500 dark:hover:text-teal-400 font-medium ${
                      activeLink === link.href
                        ? 'text-teal-500 dark:text-teal-400'
                        : ''
                    }`}
                  >
                    {link.name}
                  </a>
                  <motion.span
                    className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full shadow-[0_0_5px_rgba(0,255,255,0.7)]"
                    variants={linkHover}
                    initial="rest"
                    animate={activeLink === link.href ? 'hover' : 'rest'}
                  />
                </motion.li>
              ))}
              <motion.a
                href="/path-to-your-cv.pdf"
                download
                whileHover={{ scale: 1.05 }}
                onClick={handleButtonClick}
                className="relative overflow-hidden mt-4 px-6 py-2 bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-medium rounded-md hover:from-teal-600 hover:to-indigo-700"
              >
                Download CV
              </motion.a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-teal-500 to-indigo-500"
        style={{ width: `${scrollProgress}%` }}
        initial={{ width: 0 }}
        animate={{ width: `${scrollProgress}%` }}
        transition={{ duration: 0.2 }}
      />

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
    </motion.nav>
  );
}
