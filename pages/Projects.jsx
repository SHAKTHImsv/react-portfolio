import React, { useEffect } from 'react'
import Line from '../components/Line'
import Card from '../components/Card'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

import rural_connect from '../assets/rural_connect.jpg'
import Car from '../assets/car_retailer.jpg'
import Mini from '../assets/Mini_ecommerce.jpg'
import AI1 from '../assets/AI1.jpg'
import AI2 from '../assets/AI2.jpg'
import AI3 from '../assets/AI3.jpg'

function Projects() {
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
            className="flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 py-12 text-white"
            initial={{ opacity: 0, y: 100 }}
            animate={controls}
        >
            <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4">
                My Projects
            </h1>

            <Line />

            <p className="text-base sm:text-lg md:text-xl text-gray-300 text-left sm:text-justify mt-4 mb-10 max-w-4xl">
                I have hands-on experience in Web Development, App Development, UI/UX Design, and Generative AI.
                My projects span building responsive websites, intuitive mobile apps, user-centered interfaces, and AI-powered solutions.
                This diverse skill set enables me to bridge design, development, and innovation effectively.
            </p>

            {/* Responsive Grid for Projects */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
                <Card image={rural_connect} title="Rural Connect"  link="https://SHAKTHImsv.github.io/rural_connect"/>
                <Card image={Mini} title="Mini Ecommerce Platform" link="https://github.com/SHAKTHImsv/MERN-Ecommerce" />
                <Card image={Car} title="Car Retailer Platform" link="https://SHAKTHImsv.github.io/Car-rettailer" />
                <Card image={AI1} title="Google Sheet Analyzer" link="https://github.com/SHAKTHImsv" />
                <Card image={AI2} title="AI Powered Chatbot"  link="https://github.com/SHAKTHImsv" />
                <Card image={AI3} title="Talk to DB"  link="https://github.com/SHAKTHImsv" />
        
            </div>


            <motion.button
  onClick={() => window.location.href = 'https://github.com/SHAKTHImsv'}
  className="bg-orange-500 rounded-xl px-8 py-4 text-white mt-8"
 whileHover={{scale:1.1}}

>
  Explore More on GitHub
</motion.button>

        </motion.div>
    )
}

export default Projects
