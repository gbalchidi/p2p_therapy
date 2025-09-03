"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Check, X, Star, Shield, Zap } from 'lucide-react'
import { trackEngagement } from '@/lib/analytics'

const PricingSection: React.FC = () => {
  const handlePlanClick = (plan: string) => {
    trackEngagement.pricingClick(plan)
    window.location.href = '/billing'
  }

  const plans = [
    {
      name: 'Бесплатно',
      price: '0₽',
      period: 'навсегда',
      description: 'Попробуй без риска',
      features: [
        { text: '5 сессий для знакомства', included: true },
        { text: 'Базовое сопоставление', included: true },
        { text: 'Приоритетный поиск', included: false },
        { text: 'Неограниченные сессии', included: false },
      ],
      buttonText: 'Начать бесплатно',
      highlighted: false,
    },
    {
      name: 'Антикризис',
      price: '690₽',
      period: 'в месяц',
      description: 'Экстренная помощь',
      features: [
        { text: '20 сессий в месяц', included: true },
        { text: 'Кнопка экстренной помощи', included: true },
        { text: 'Базовое сопоставление', included: true },
        { text: 'Приоритетный поиск', included: false },
      ],
      buttonText: 'Выбрать Антикризис',
      highlighted: false,
    },
    {
      name: 'Безлимит',
      price: '1990₽',
      period: 'в месяц',
      description: 'Полная поддержка',
      badge: 'ПОПУЛЯРНЫЙ',
      features: [
        { text: 'Неограниченные сессии', included: true },
        { text: 'Приоритетный поиск (< 10 сек)', included: true },
        { text: 'Выбор по тегам и настроению', included: true },
        { text: 'История сессий', included: true },
        { text: 'Кнопка экстренной помощи', included: true },
      ],
      buttonText: 'Выбрать Безлимит',
      highlighted: true,
    },
  ]

  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-background" id="pricing">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-6">
            Когда психолог <span className="text-primary">не поможет</span>
          </h2>
          <p className="text-lg sm:text-xl text-text/70 max-w-3xl mx-auto">
            Поговори с тем, кто пережил то же самое
          </p>
        </motion.div>

        {/* Comparison Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6 mb-12 text-center"
        >
          <p className="text-lg font-medium text-text">
            💸 1 консультация психолога = <span className="text-error font-bold">5,000₽</span>
          </p>
          <p className="text-lg font-medium text-text mt-2">
            ✨ P2P поддержка на месяц = <span className="text-success font-bold">1,990₽</span>
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative bg-surface rounded-2xl p-8 ${
                plan.highlighted 
                  ? 'ring-2 ring-primary shadow-xl scale-105' 
                  : 'shadow-lg'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-text mb-2">{plan.name}</h3>
                <p className="text-text/60 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-text">{plan.price}</span>
                  <span className="text-text/60">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-success flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${feature.included ? 'text-text' : 'text-text/40'}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handlePlanClick(plan.name)}
                className={`w-full py-3 rounded-full font-semibold transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:scale-105'
                    : 'bg-gray-100 text-text hover:bg-gray-200'
                }`}
              >
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-surface px-6 py-3 rounded-full shadow-lg">
            <Shield className="w-5 h-5 text-success" />
            <span className="text-text/80">Отмена подписки в любой момент</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PricingSection