import React from 'react'
import Line from '../components/Line'
import { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Form from '../components/Form'



function Contact() {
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
                transition: { delay: 0.8, type: "spring" } 
            })
        }
    }, [controls, inView])

    return (
      
        <motion.div 
            ref={ref} 
            className='flex flex-col items-center justify-center p-8 text-white'
            initial={{ opacity: 0, y: 100 }} 
            animate={controls} 
        >
            <h1 className='text-4xl font-bold'>Contact Me</h1>
           <Line/>
           
           
            
                <Form/>

            
        </motion.div>
    )
}

export default Contact