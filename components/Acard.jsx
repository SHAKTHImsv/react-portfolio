import React from 'react'
import {motion} from 'framer-motion'
function Acard(props) {
  return (
    <motion.div className='border rounded-xl p-4 flex flex-col items-center justify-center'
    initial={{x:'-100vw'}}
    animate={{x:'0vw'}}
    transition={{duration:1.5}}
    whileHover={{scale:1.1}}
    >
        <img src={props.image} className='border rounded-xl'/>
        <h1 className='text-2xl mt-4'>{props.title}</h1>
        <p className='text-lg'>{props.para}</p>
        
    </motion.div>
  )
}

export default Acard