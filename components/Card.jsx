import React from 'react'
import {motion} from 'framer-motion'
function Card(props) {
  return (
    <motion.div className='border rounded-xl p-4 flex flex-col items-center justify-center'
    initial={{x:'-100vw'}}
    animate={{x:'0vw'}}
    whileHover={{scale:1.1}}
    transition={{duration:1.5}}
    >
        <img src={props.image} className='border rounded-xl'/>
        <h1 className='text-2xl mt-4'>{props.title}</h1>
        <p className='text-lg'>{props.para}</p>
        <motion.button className='bg-orange-500 text-white mt-4 rounded-2xl px-4 py-2'
        onClick={() => window.location.href =props.link}
        whileHover={{scale:1.1}}
        >Explore</motion.button>
    </motion.div>
  )
}

export default Card