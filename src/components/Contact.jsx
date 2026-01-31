import React, { useState } from 'react';
import { FaEnvelope, FaCopy, FaCheck } from 'react-icons/fa';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = "psudharshan1780@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="contact"
      className="w-full h-screen bg-background p-4 text-primary"
    >
      <div className="flex flex-col p-4 justify-center max-w-screen-lg mx-auto h-full">
        <div className="pb-8">
          <p className="text-4xl font-bold inline border-b-4 border-secondary/20">
            Contact
          </p>
          <p className="py-6 text-secondary">Get in touch with me</p>
        </div>

        <div className="flex justify-center items-center w-full">
             <div className='flex flex-col gap-6 w-full max-w-md'>
                  <div className='flex items-center justify-between p-6 bg-surface rounded-sm border border-white/5 hover:border-white/10 transition-all'>
                       <div className='flex items-center gap-4'>
                            <div className='p-3 text-secondary'>
                                <FaEnvelope size={24}/>
                            </div>
                            <div>
                                <p className='text-sm text-secondary mb-1'>Email</p>
                                <p className='text-xl font-semibold tracking-tight'>{email}</p>
                            </div>
                       </div>
                       
                       <button 
                         onClick={handleCopy}
                         className={`p-3 rounded-sm transition-all duration-300 ${copied ? 'text-green-500' : 'text-secondary hover:text-primary hover:bg-white/5'}`}
                         title="Copy Email"
                       >
                         {copied ? <FaCheck size={20} /> : <FaCopy size={20} />}
                       </button>
                  </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
