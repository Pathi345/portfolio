import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className='w-full bg-surface text-secondary py-8 px-4 border-t border-white/5'>
        <div className='max-w-screen-lg mx-auto flex flex-col items-center justify-center'>
            <div className='flex gap-6 mb-4'>
             <a href="https://github.com/Pathi345" target="_blank" rel="noopener noreferrer" className='hover:text-primary transition-colors'><FaGithub size={24}/></a>
             <a href="https://www.linkedin.com/in/pathi-sudharshan-631823190/" target="_blank" rel="noopener noreferrer" className='hover:text-primary transition-colors'><FaLinkedin size={24}/></a>
            </div>
            <p className='text-sm mb-2'> Pathi Sudharshan</p>
            <p className='text-sm'></p>
        </div>
    </div>
  );
};

export default Footer;
