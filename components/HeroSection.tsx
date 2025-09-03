"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Users, Clock, Shield } from 'lucide-react'
import Image from 'next/image'
import { trackEngagement } from '@/lib/analytics'

const HeroSection: React.FC = () => {
  const handleCTAClick = () => {
    trackEngagement.heroCtaClick()
    window.location.href = '/billing'
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-primary via-primary/90 to-secondary/80 pt-20 pb-8 sm:pb-4 overflow-x-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-8 lg:px-12 pb-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          
          {/* Left Column - Text Content */}
          <div className="text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-6 py-3 mb-8 relative"
            >
              <Users className="w-5 h-5 text-white" />
              <span className="text-white font-medium">Уже 5000+ человек нашли поддержку</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="text-white">Мы рядом, когда</span>
              <br />
              <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">«НАКРЫЛО»</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-white/90 mb-12 max-w-xl leading-relaxed"
            >
              Поговори с тем, кто понимает твою боль.
              <br />
              <span className="font-semibold">Анонимно. Прямо сейчас.</span>
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mb-12"
            >
              <button 
                onClick={handleCTAClick} 
                className="bg-white hover:bg-white/90 text-primary text-base sm:text-lg px-6 sm:px-12 py-4 sm:py-4 rounded-full font-semibold group inline-flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl animate-glow whitespace-nowrap"
              >
                Начать бесплатно
                <ArrowRight className="ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-xl"
            >
              <div className="flex items-center gap-3 text-white/90">
                <Clock className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm sm:text-base">30 секунд до контакта</span>
              </div>
              <div className="flex items-center gap-3 text-white/90">
                <Shield className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm sm:text-base">100% анонимность</span>
              </div>
              <div className="flex items-center gap-3 text-white/90">
                <Users className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm sm:text-base">500+ км между вами</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full"
          >
            <Image 
              src="/hero-illustration.svg" 
              alt="P2P Therapy - анонимная поддержка"
              fill
              className="object-contain"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              quality={100}
            />
          </motion.div>
        </div>

        {/* Bottom Info Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="relative w-full max-w-6xl mx-auto mt-16 sm:mt-20 mb-8 sm:mb-4"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Здесь тебя слушают</h3>
                <p className="text-white/80 text-sm">
                  Найди человека, который прошел через то же самое
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Без осуждения</h3>
                <p className="text-white/80 text-sm">
                  Только понимание и поддержка от равных
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Прямо сейчас</h3>
                <p className="text-white/80 text-sm">
                  5 бесплатных сессий для начала
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection