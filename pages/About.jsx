import React, { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Line from '../components/Line'

function About() {
  const controls = useAnimation()
  const [ref, inView] = useInView({
    threshold: 0.2, // Trigger when 20% of the component is visible
    triggerOnce: true, // Animate only once
  })

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { delay: 0.5, type:"spring"}
      })
    }
  }, [controls, inView])

  return (
    <motion.div
      ref={ref}
      className='flex flex-col items-center justify-center mt-3 text-white px-8'
      initial={{ opacity: 0, y: 100 }}
      animate={controls}
    >
      <h1 className='font-bold text-4xl mt-15'>About Me</h1>
      <Line/>
      <p className='mt-8 mb-8 text-lg'>
        I’m a versatile creator skilled in web development, app building, UI/UX design, and generative AI. I focus on crafting seamless digital experiences that blend smart technology with intuitive, user-first design. From designing sleek interfaces to developing full-stack solutions, I bring ideas to life with creativity and innovation. I thrive at the intersection of code, design, and AI, pushing boundaries to deliver intelligent and impactful products that feel natural and inspiring. By integrating the latest AI advancements, I enhance user interactions and streamline complex processes. My goal is to transform concepts into engaging, efficient solutions that not only meet but exceed user expectations. Every project is an opportunity to fuse aesthetics and functionality into a cohesive digital journey.
      </p>
    </motion.div>
  )
}

export default About
