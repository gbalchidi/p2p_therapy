"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, Shield, Clock } from 'lucide-react'
import { trackEngagement } from '@/lib/analytics'

const CTASection: React.FC = () => {
  const handleCTAClick = () => {
    trackEngagement.ctaSectionClick()
    window.location.href = '/billing'
  }

  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-gradient-to-br from-primary to-secondary">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Ты не один. Мы рядом
          </h2>
          
          <p className="text-lg sm:text-xl text-white/90 mb-12 max-w-3xl mx-auto">
            Начни с 5 бесплатных сессий и убедись, что поддержка равных работает
          </p>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-12 max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 text-white/90">
            <MessageCircle className="w-6 h-6 flex-shrink-0" />
            <span>Без регистрации</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-white/90">
            <Shield className="w-6 h-6 flex-shrink-0" />
            <span>Анонимно</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-white/90">
            <Clock className="w-6 h-6 flex-shrink-0" />
            <span>Отмена в любой момент</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center items-center mb-16 px-4"
        >
          <button 
            onClick={handleCTAClick} 
            className="bg-white hover:bg-white/90 text-primary font-semibold text-base sm:text-lg px-6 sm:px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg group inline-flex items-center justify-center whitespace-normal text-center"
          >
            <span>Начать бесплатно</span>
            <ArrowRight className="ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform flex-shrink-0" />
          </button>
        </motion.div>

        {/* FAQ Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-left"
        >
          <h3 className="text-xl font-bold text-white mb-4">Частые вопросы:</h3>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-white mb-2">❓ Это замена психотерапии?</h4>
              <p className="text-white/80 text-sm">
                Нет, это поддержка равных. При серьезных проблемах рекомендуем обратиться к специалисту.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-2">🔒 Насколько это анонимно?</h4>
              <p className="text-white/80 text-sm">
                Полностью. Мы соединяем людей на расстоянии 500+ км, вы общаетесь через бота-посредника.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-2">🚫 Что если собеседник неадекватный?</h4>
              <p className="text-white/80 text-sm">
                Есть кнопка "Сменить собеседника" и система жалоб. Мы блокируем нарушителей.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Final Trust Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <p className="text-white/70 text-sm">
            Присоединяйся к 5000+ людей, которые уже нашли поддержку
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection