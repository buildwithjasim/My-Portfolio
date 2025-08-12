import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer/Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 scroll-smooth">
      <Navbar />

      <section id="home">
        <Outlet />
      </section>

      <Footer />
    </div>
  );
}
