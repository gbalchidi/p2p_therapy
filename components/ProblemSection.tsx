"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { DollarSign, Clock, Users, MessageSquareOff } from 'lucide-react'

const ProblemSection: React.FC = () => {
  const problems = [
    {
      icon: <DollarSign className="w-12 h-12 text-error" />,
      title: "Дорогая терапия",
      description: "5000 руб за сессию - непозволительная роскошь для большинства",
      stat: "20000₽",
      statLabel: "в месяц на терапию"
    },
    {
      icon: <Clock className="w-12 h-12 text-error" />,
      title: "Долгое ожидание",
      description: "4-6 недель до первого приема к психологу",
      stat: "42 дня",
      statLabel: "среднее ожидание"
    },
    {
      icon: <MessageSquareOff className="w-12 h-12 text-error" />,
      title: "Не с кем поговорить",  
      description: "Друзья не понимают твоих проблем, а родные устали слушать",
      stat: "73%",
      statLabel: "чувствуют изоляцию"
    }
  ]

  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-background">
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
            Ты <span className="text-primary">не один</span>
          </h2>
          <p className="text-lg sm:text-xl text-text/70 max-w-3xl mx-auto">
            Миллионы людей сталкиваются с теми же проблемами. Но помощь часто недоступна в моменте
          </p>
        </motion.div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-surface rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="bg-error/10 w-20 h-20 rounded-2xl flex items-center justify-center mb-6">
                {problem.icon}
              </div>
              <h3 className="text-2xl font-bold text-text mb-3">{problem.title}</h3>
              <p className="text-text/70 mb-6 flex-grow">{problem.description}</p>
              <div className="border-t border-gray-200 pt-4">
                <p className="text-3xl font-bold text-primary">{problem.stat}</p>
                <p className="text-sm text-text/60">{problem.statLabel}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Context */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 text-center"
        >
          <p className="text-xl font-medium text-text">
            "Я понимаю что нужна помощь, но не могу себе позволить психолога"
          </p>
          <p className="text-text/60 mt-2">— История каждого второго человека в кризисе</p>
        </motion.div>
      </div>
    </section>
  )
}

export default ProblemSection