import React from 'react'
import { motion } from 'framer-motion'

function Circle({ image, delay = 0 }) {
  return (
    <motion.div
      className="circle"
      animate={{ y: [0, -15, 0] }}  // move up by 15px then back
      transition={{
        duration: 1.5,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "loop",
        delay,
      }}
      style={{
        width: 80,
        height: 80,
        borderRadius: '50%',
        backgroundColor: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        margin: 8,
      }}
    >
      <img
        src={image}
        alt="skill icon"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
    </motion.div>
  )
}

export default Circle
