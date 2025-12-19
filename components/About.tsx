'use client'

import { motion } from 'framer-motion'
import { portfolioConfig } from '@/config/portfolio'
import { useInView } from 'react-intersection-observer'
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi'

export function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 bg-white dark:bg-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-primary-100 to-purple-100 dark:from-primary-900 dark:to-purple-900 rounded-2xl p-8">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                {portfolioConfig.personal.bio}
              </p>
              <div className="space-y-4">
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <FiMapPin className="w-5 h-5 mr-3 text-primary-600" />
                  <span>{portfolioConfig.personal.location}</span>
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <FiMail className="w-5 h-5 mr-3 text-primary-600" />
                  <a
                    href={portfolioConfig.social.email}
                    className="hover:text-primary-600 transition-colors"
                  >
                    {portfolioConfig.personal.email}
                  </a>
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <FiPhone className="w-5 h-5 mr-3 text-primary-600" />
                  <span>{portfolioConfig.personal.phone}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: 'Years of Experience', value: '10+' },
              { label: 'ARR Growth', value: '$56M' },
              { label: 'Team Members Led', value: '72+' },
              { label: 'Fortune 500 Clients', value: '11+' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 text-center"
              >
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

