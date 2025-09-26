import React from 'react'
import {motion} from 'framer-motion'
function ProjectCategory() {
  return (
    <motion.div className='flex mb-8'
    initial={{x:'-100vw'}}
    animate={{x:'0vw'}}
    transition={{duration:1}}
    >
        <motion.button className='border-4 border-orange-600 rounded-tl-xl rounded-bl-xl text-white bg-ambar-400 px-10 py-2' whileHover={{scale:1.1}}>Web Projects</motion.button>
        <motion.button className='border-4 border-orange-600 text-white bg-ambar-400 px-10 py-2' whileHover={{scale:1.1}}>App Projects</motion.button>
        <motion.button className='border-4 border-orange-600 text-white bg-ambar-400 px-10 py-2' whileHover={{scale:1.1}}>Gen AI Projects</motion.button>
        <motion.button className='border-4 border-orange-600 rounded-tr-xl rounded-br-xl text-white bg-ambar-400 px-10 py-2' whileHover={{scale:1.1}}>UI / UX Projects</motion.button>

    </motion.div>
  )
}

export default ProjectCategory