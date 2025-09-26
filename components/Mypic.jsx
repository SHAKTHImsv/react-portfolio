import React, { useEffect, useRef } from 'react';
import me from '../assets/dev.webp';
import { motion } from 'framer-motion';
import Typed from 'typed.js';

function Mypic() {
  const typedEl = useRef(null); // reference to span element
  const typedInstance = useRef(null); // store instance to destroy later

  useEffect(() => {
    typedInstance.current = new Typed(typedEl.current, {
      strings: ['Web Developer', 'App Developer', 'Gen AI Engineer', 'UI/UX Designer'],
      typeSpeed: 60,
      backSpeed: 30,
      loop: true,
    });

    // Cleanup on unmount
    return () => {
      typedInstance.current.destroy();
    };
  }, []);

  return (
    <div
      className='grid grid-cols-1 md:grid-cols-2 h-screen bg-black'
     
    >
      <motion.div className='flex flex-col items-center justify-center text-white text-center px-4'
      initial={{x:'-100vw'}}
      animate={{x:'0vw'}}
      transition={{delay:1.5,type:"spring",stable:180}}
      >
        <h1 className='text-4xl md:text-5xl font-bold mb-4 sm:mt-4'>Hello,</h1>
        <h2 className='text-2xl md:text-3xl flex gap-2 items-center'>
          I'm a{' '}
          <span className='text-orange-400' ref={typedEl}></span>
        </h2>
        <p className='text-lg mt-3 text-center'>   As a Web Developer, App Developer, UI/UX Designer, and Generative AI Engineer, I craft digital experiences that are as intelligent as they are intuitive. From designing sleek, user-first interfaces to engineering full-stack solutions and integrating cutting-edge AI, I bring ideas to life at the intersection of code, design, and innovation.</p>
      </motion.div>

      <motion.div
  className="flex items-start md:items-center justify-center"
  initial={{ x: '100vw' }}
  animate={{ x: '0vw' }}
  transition={{ delay: 1.5, type: 'spring', stiffness: 180 }}
>
  <img
    src={me}
    alt="Developer"
    className="h-80 md:h-96 rounded-lg shadow-lg mt-10 md:mt-0"
  />
</motion.div>
    </div>
  );
}

export default Mypic;
