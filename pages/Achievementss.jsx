import React, { useEffect } from 'react'
import Line from '../components/Line'
import Acard from '../components/Acard'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import p1 from '../assets/p1.jpg'
import p2 from '../assets/p2.jpg'
import p3 from '../assets/p3.jpg'

function Achievementss() {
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
                My Achievements
            </h1>
            <Line />

            {/* Responsive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 w-full max-w-6xl">
                <Acard image={p1} para="I've secured second place in the Web Design contest at AVS Engineering College, Salem." />
                <Acard image={p2} para="I've secured second place in the Code Debugging contest at Dhirajilal Gandhi Engineering College, Salem." />
                <Acard image={p3} para="I've secured second place in the Web Development in React contest at Muthayammal Engineering College, Salem." />
            </div>
        </motion.div>
    )
}

export default Achievementss
