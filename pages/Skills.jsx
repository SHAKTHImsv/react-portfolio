import React, { useEffect } from 'react'
import Line from '../components/Line'
import MulCircle from '../components/MulCircle'
import { useInView } from 'react-intersection-observer'
import { motion, useAnimation } from 'framer-motion'

function Skills() {
  const controls = useAnimation()
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { delay: 0.5, type: "spring" }
      })
    }
  }, [controls, inView])

  return (
    <motion.div
      className='flex flex-col items-center justify-center mt-8 text-white px-8 pb-8'
      initial={{ opacity: 0, y: 100 }}
      animate={controls}
      ref={ref}  // <-- Attach ref here to trigger animation when visible
    >
      <h1 className='text-4xl font-bold'>My Skills</h1>
      <Line />
      <div className='flex gap-5 w-full flex-wrap justify-center'>
        <MulCircle />
      </div>
    </motion.div>
  )
}

export default Skills
