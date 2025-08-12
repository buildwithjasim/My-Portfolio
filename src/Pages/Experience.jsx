import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    name: 'EduManage - Education Management Platform',
    techStack: 'React, Node.js, Express, MongoDB, Tailwind CSS',
    duration: 'Jan 2023 - Present',
    description:
      'Developed a full-featured MERN stack platform for managing educational institutions with roles like Admin, Teacher, and Student, including dashboards, authentication, and dynamic content.',
  },
  {
    name: 'DreamStay - Hotel Booking Platform',
    techStack: 'React, Firebase, Node.js, Express, MongoDB, Tailwind CSS',
    duration: 'Jun 2022 - Dec 2022',
    description:
      'Built a responsive hotel booking web application with user authentication, room filtering, booking management, reviews, and payment integration.',
  },
  {
    name: 'Portfolio Website',
    techStack: 'React, Vite, Tailwind CSS, Framer Motion',
    duration: 'Mar 2022 - May 2022',
    description:
      'Created a modern, animated, and professional portfolio website showcasing projects, skills, and experiences with smooth transitions and responsive design.',
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-6 lg:px-16 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100"
    >
      <motion.div
        className="container mx-auto max-w-5xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold mb-12 text-center md:text-left text-indigo-600 dark:text-indigo-400">
          Experience (Projects)
        </h2>

        <div className="relative border-l-4 border-indigo-600 dark:border-indigo-400 ml-4 md:ml-12">
          {projects.map(({ name, techStack, duration, description }, index) => (
            <motion.div
              key={index}
              className="mb-12 ml-6 md:ml-12 relative"
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <span className="absolute -left-8 top-2 w-6 h-6 rounded-full bg-indigo-600 dark:bg-indigo-400 border-4 border-white dark:border-gray-900"></span>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                  <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
                    {name}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {duration}
                  </span>
                </div>
                <h4 className="text-md font-medium mb-3">{techStack}</h4>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
