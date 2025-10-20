import React from 'react'
import VisionIcon from '../assets/VisionIcon.svg'
import MissionIcon from '../assets/MissionIcon.svg'
import { motion } from 'framer-motion'

export default function VisionMission() {

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <section className='container-props mt-25'>
        {/* Wrapper  */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
            {/* Vision Text */}
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='duration-300 hover:scale-101 transition p-10 bg-card-bg flex flex-col gap-y-10 rounded-3xl lg:order-1 order-2'>
                <div className='flex gap-x-5 items-center'>
                    <img className='size-12' src={VisionIcon} alt="" aria-hidden="true" />
                    <h2 className='text-heading font-bold text-4xl leading-12'>Our Vision</h2>
                </div>
                <div>
                    <p className='text-sub-heading font-normal text-base leading-6'>To be the region’s trusted partner in building future-ready people, rooted in Arab values and reaching across the world.</p>
                </div>
            </motion.div>
            {/* Vision Image  */}
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='duration-300 hover:scale-101 transition vision-bg h-[216px] lg:h-auto bg-cover bg-no-repeat rounded-3xl order-1 lg:order-2'></motion.div>

            {/* Mission Grid  */}
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='lg:col-span-2 p-10 bg-card-bg flex flex-col gap-y-10 rounded-3xl order-3 hover:scale-101 transition duration-300'>
                <div className='flex gap-x-5 items-center'>
                    <img className='size-12' src={MissionIcon} alt="" aria-hidden="true" />
                    <h2 className='text-heading font-bold text-4xl leading-12'>Our Mission</h2>
                </div>
                <div className='grid grid-cols-1 lg:gap-x-15 lg:grid-cols-2 gap-y-10'>
                    <div className='flex flex-col gap-y-5'>
                        <h3 className='text-heading font-semibold text-xl leading-6'>For Future Generations</h3>
                        <p className='text-sub-heading font-normal text-base leading-6'>Deliver inspiring programs that nurture communication, innovation, leadership, and life skills, giving young people the luxury of practice before they make career-defining choices.</p>
                    </div>
                    <div className='flex flex-col gap-y-5'>
                        <h3 className='text-heading font-semibold text-xl leading-6'>For Today's Leaders</h3>
                        <p className='text-sub-heading font-normal text-base leading-6'>Provide high-impact HR and L&D consultancy, from organizational frameworks and performance systems to academies, learning technologies, and AI-driven programs that prepare workforces for the future.</p>
                    </div>
                </div>
            </motion.div>
        </div>
    </section>
  )
}
