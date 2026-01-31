import React, { useState } from 'react';
import { FaBars, FaTimes, FaGithub, FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [nav, setNav] = useState(false);

  const links = [
    { id: 1, link: 'home' },
    { id: 2, link: 'about' },
    { id: 3, link: 'education' },
    { id: 4, link: 'skills' },
    { id: 5, link: 'projects' },
    { id: 6, link: 'contact' },
  ];

  return (
    <div className="flex justify-between items-center w-full h-20 px-4 text-primary bg-background/90 backdrop-blur-sm fixed z-50 border-b border-white/5">
      <div className='flex items-center gap-4'>
        <h1 className="text-3xl font-bold ml-2 text-primary cursor-pointer tracking-tighter">
          <a href="#home">Pathi.</a>
        </h1>
        <div className="hidden lg:flex gap-4 ml-4">
             <a href="https://github.com/Pathi345" target="_blank" rel="noopener noreferrer" className='text-secondary hover:text-primary transition-colors'><FaGithub size={20}/></a>
             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className='text-secondary hover:text-primary transition-colors'><FaLinkedin size={20}/></a>
        </div>
      </div>

      <ul className="hidden md:flex">
        {links.map(({ id, link }) => (
          <li
            key={id}
            className="px-4 cursor-pointer capitalize font-medium text-gray-400 hover:scale-105 hover:text-accent duration-200"
          >
            <a href={`#${link}`}>{link}</a>
          </li>
        ))}
      </ul>

      <div
        onClick={() => setNav(!nav)}
        className="cursor-pointer pr-4 z-10 text-gray-500 md:hidden"
      >
        {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
      </div>

      {nav && (
        <ul className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-black to-gray-800 text-gray-500">
          {links.map(({ id, link }) => (
            <li
              key={id}
              className="px-4 cursor-pointer capitalize py-6 text-4xl"
            >
              <a onClick={() => setNav(!nav)} href={`#${link}`}>
                {link}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Navbar;
