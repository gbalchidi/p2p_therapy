"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Zap, Shield, DollarSign, Clock } from 'lucide-react'

const SolutionSection: React.FC = () => {
  const solutions = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Моментальный коннект",
      description: "Найди собеседника за 30 секунд",
      highlight: "30 сек",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Полная анонимность", 
      description: "500+ км между вами - никогда не встретитесь",
      highlight: "100%",
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Доступная цена",
      description: "1990 руб/месяц вместо 20000",
      highlight: "10x дешевле",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 доступность",
      description: "Поддержка когда она нужна, а не по записи",
      highlight: "Всегда",
    }
  ]

  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-surface">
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
            Здесь тебя <span className="text-primary">слушают</span>
          </h2>
          <p className="text-lg sm:text-xl text-text/70 max-w-3xl mx-auto">
            P2P терапия соединяет людей с похожим опытом. Те, кто прошел через то же самое, понимают тебя лучше любого психолога
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 flex flex-col"
            >
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-primary">
                {solution.icon}
              </div>
              <h3 className="text-xl font-bold text-text mb-2">{solution.title}</h3>
              <p className="text-text/70 mb-4 flex-grow">{solution.description}</p>
              <div>
                <div className="inline-block bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold px-3 py-1 rounded-full">
                  {solution.highlight}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-center text-text mb-12">
            Начни за 3 простых шага
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Зарегистрируйся",
                description: "Быстрая регистрация через email"
              },
              {
                step: "2",
                title: "Выбери свои темы",
                description: "Тревожность, выгорание, одиночество..."
              },
              {
                step: "3",
                title: "Начни общение",
                description: "Бот найдет собеседника с похожим опытом"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <div className="bg-gradient-to-br from-primary to-secondary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-text mb-1">{item.title}</h4>
                  <p className="text-text/70">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Visual CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Первые 5 сессий бесплатно
          </h3>
          <p className="text-white/90 mb-6">
            Попробуй без риска и убедись, что P2P поддержка работает
          </p>
          <button 
            onClick={() => window.location.href = '/billing'}
            className="bg-white text-primary font-bold px-8 py-3 rounded-full hover:shadow-lg transition-all hover:scale-105"
          >
            Начать прямо сейчас
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default SolutionSection