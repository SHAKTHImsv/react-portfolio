import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi'; // for hamburger and close icons

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        className="flex items-center justify-between p-4 px-6 md:px-14 bg-black text-white mt-5"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Logo */}
        <div className="title">
          <h1 className="font-bold text-2xl sm:text-3xl italic">Portfolio</h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex text-base lg:text-lg gap-6 lg:gap-10 font-bold">
          <a href="#home" className="hover:text-orange-400 transition">Home</a>
        <a href="#about" className="hover:text-orange-400 transition">About Me</a>
        <a href="#skills" className="hover:text-orange-400 transition">Skills</a>
        <a href="#projects" className="hover:text-orange-400 transition">Projects</a>
        <a href="#achievements" className="hover:text-orange-400 transition">Achievements</a>
        <a href="#contact" className="hover:text-orange-400 transition">Contact</a>
        </div>

        {/* Hamburger Icon (Mobile) */}
        <div className="md:hidden">
          {isOpen ? (
            <FiX size={28} onClick={() => setIsOpen(false)} className="cursor-pointer" />
          ) : (
            <FiMenu size={28} onClick={() => setIsOpen(true)} className="cursor-pointer" />
          )}
        </div>
      </motion.nav>

      {/* Animated Line */}
      <motion.div
        className="flex justify-end"
        initial={{ x: '100vw' }}
        animate={{ x: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="hidden lg:block bg-white mt-2 mr-6 md:mr-8" style={{ width: '50%', height: '1px' }}></div>
      </motion.div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden bg-black text-white px-6 py-4 space-y-4 font-semibold text-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="cursor-pointer" onClick={() => setIsOpen(false)}>Home</h2>
          <h2 className="cursor-pointer" onClick={() => setIsOpen(false)}>About Me</h2>
          <h2 className="cursor-pointer" onClick={() => setIsOpen(false)}>Skills</h2>
          <h2 className="cursor-pointer" onClick={() => setIsOpen(false)}>Projects</h2>
          <h2 className="cursor-pointer" onClick={() => setIsOpen(false)}>Achievements</h2>
          <h2 className="cursor-pointer" onClick={() => setIsOpen(false)}>Contact</h2>
        </motion.div>
      )}
    </>
  );
}

export default Navbar;
