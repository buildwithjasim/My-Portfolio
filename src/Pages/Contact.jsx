import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import Tilt from 'react-parallax-tilt';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setLoading(true);
      try {
        const res = await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (res.ok) {
          Swal.fire({
            icon: 'success',
            title: 'Thank you!',
            text: data.message || 'Your message has been sent.',
            timer: 3000,
            showConfirmButton: false,
            background: '#fff',
            customClass: {
              popup: 'dark:bg-gray-800 dark:text-gray-100',
            },
          });
          setFormData({ name: '', email: '', message: '' });
        } else {
          throw new Error(data.error || 'Failed to send message');
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Oops!',
          text: error.message,
          background: '#fff',
          customClass: {
            popup: 'dark:bg-gray-800 dark:text-gray-100',
          },
        });
      } finally {
        setLoading(false);
      }
    }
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
      'bg-white/30',
      'rounded-full',
      'animate-ripple'
    );
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  // Animation variants
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="contact"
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
          variants={childVariants}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
        >
          Contact Me
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg p-8 rounded-xl shadow-lg border border-teal-500/30"
            variants={childVariants}
          >
            <div>
              <motion.label
                htmlFor="name"
                className="block mb-2 font-semibold text-gray-700 dark:text-gray-300"
                variants={childVariants}
              >
                Name
              </motion.label>
              <motion.input
                type="text"
                name="name"
                id="name"
                className={`w-full px-4 py-3 rounded-md border bg-transparent focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-900/50 dark:border-gray-700 ${
                  errors.name ? 'border-red-500' : 'border-teal-500/50'
                }`}
                value={formData.name}
                onChange={handleChange}
                disabled={loading}
                whileFocus={{ boxShadow: '0 0 10px rgba(0, 255, 255, 0.5)' }}
                transition={{ duration: 0.3 }}
              />
              {errors.name && (
                <motion.p
                  className="mt-1 text-red-500 text-sm"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
                >
                  {errors.name}
                </motion.p>
              )}
            </div>

            <div>
              <motion.label
                htmlFor="email"
                className="block mb-2 font-semibold text-gray-700 dark:text-gray-300"
                variants={childVariants}
              >
                Email
              </motion.label>
              <motion.input
                type="email"
                name="email"
                id="email"
                className={`w-full px-4 py-3 rounded-md border bg-transparent focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-900/50 dark:border-gray-700 ${
                  errors.email ? 'border-red-500' : 'border-teal-500/50'
                }`}
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                whileFocus={{ boxShadow: '0 0 10px rgba(0, 255, 255, 0.5)' }}
                transition={{ duration: 0.3 }}
              />
              {errors.email && (
                <motion.p
                  className="mt-1 text-red-500 text-sm"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
                >
                  {errors.email}
                </motion.p>
              )}
            </div>

            <div>
              <motion.label
                htmlFor="message"
                className="block mb-2 font-semibold text-gray-700 dark:text-gray-300"
                variants={childVariants}
              >
                Message
              </motion.label>
              <motion.textarea
                name="message"
                id="message"
                rows="5"
                className={`w-full px-4 py-3 rounded-md border bg-transparent focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-900/50 dark:border-gray-700 ${
                  errors.message ? 'border-red-500' : 'border-teal-500/50'
                }`}
                value={formData.message}
                onChange={handleChange}
                disabled={loading}
                whileFocus={{ boxShadow: '0 0 10px rgba(0, 255, 255, 0.5)' }}
                transition={{ duration: 0.3 }}
              ></motion.textarea>
              {errors.message && (
                <motion.p
                  className="mt-1 text-red-500 text-sm"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
                >
                  {errors.message}
                </motion.p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              className="relative overflow-hidden w-full bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white py-3 rounded-md font-semibold transition-colors duration-300 disabled:opacity-50"
              onClick={handleButtonClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {loading ? (
                <motion.div
                  className="inline-block w-5 h-5 border-2 border-t-transparent border-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
              ) : (
                'Send Message'
              )}
            </motion.button>
          </motion.form>

          {/* Google Maps + Social Links */}
          <motion.div className="space-y-8" variants={childVariants}>
            <Tilt tiltReverse scale={1.02} transitionSpeed={2500}>
              <motion.div
                className="h-64 rounded-lg overflow-hidden shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-teal-500/30"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 8px 15px rgba(0, 255, 255, 0.5)',
                }}
                transition={{ duration: 0.3 }}
              >
                <iframe
                  title="Google Maps Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902470053573!2d90.3849291149815!3d23.750883894659112!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755bf76ac68a9db%3A0x9de2d423ecdd4f64!2sJahangirnagar%20University!5e0!3m2!1sen!2sbd!4v1691863535486!5m2!1sen!2sbd"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            </Tilt>

            <motion.div variants={childVariants}>
              <motion.h3
                className="text-2xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600 dark:from-teal-400 dark:to-indigo-400"
                variants={childVariants}
              >
                Connect with me
              </motion.h3>
              <div className="flex space-x-6 text-teal-600 dark:text-teal-400 text-3xl">
                {[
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
                ].map(({ icon: Icon, href, label }, index) => (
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
                        boxShadow: '0 0 10px rgba(0, 255, 255, 0.5)',
                      }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Icon className="text-teal-600 dark:text-teal-400 hover:text-teal-500 dark:hover:text-teal-300 transition-colors" />
                      <motion.span
                        className="absolute hidden group-hover:block text-sm bg-teal-500 text-white px-2 py-1 rounded -top-8 left-1/2 -translate-x-1/2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {label}
                      </motion.span>
                    </motion.a>
                  </Tilt>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Particle Burst on Form Submit */}
        {loading &&
          Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-teal-400/50 rounded-full blur-sm"
              initial={{
                opacity: 0,
                scale: 0,
                x: Math.random() * 100 - 50,
                y: Math.random() * 100 - 50,
              }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], x: 0, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              style={{ left: '50%', top: '50%' }}
            />
          ))}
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

export default Contact;
