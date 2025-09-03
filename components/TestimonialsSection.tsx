"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote, CheckCircle } from 'lucide-react'

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: "Анна",
      age: "27 лет",
      role: "маркетолог",
      content: "Наконец-то меня понимают. Собеседник прошел через то же выгорание и дал реально работающие советы",
      rating: 5,
      tags: ["Выгорание", "Карьера"]
    },
    {
      name: "Михаил",
      age: "23 года",
      role: "студент",
      content: "Когда накрыла паническая атака в 2 ночи, нашел человека за минуту. Он помог успокоиться, потому что сам через это проходил",
      rating: 5,
      tags: ["Панические атаки", "Тревожность"]
    },
    {
      name: "Елена",
      age: "31 год",
      role: "дизайнер",
      content: "Дешевле психолога в 10 раз, но помогает не хуже. Главное - говоришь с тем, кто реально понимает",
      rating: 5,
      tags: ["Депрессия", "Одиночество"]
    }
  ]

  const metrics = [
    { number: "5000+", label: "активных пользователей" },
    { number: "85%", label: "экономии vs терапия" },
    { number: "30 сек", label: "до первого контакта" },
    { number: "4.8/5", label: "средняя оценка" }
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
            Истории тех, кто нашел <span className="text-primary">поддержку</span>
          </h2>
          <p className="text-lg sm:text-xl text-text/70 max-w-3xl mx-auto">
            Реальные отзывы людей, которым P2P терапия помогла справиться с кризисом
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              
              <p className="text-text mb-6 italic">
                "{testimonial.content}"
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {testimonial.tags.map((tag, idx) => (
                  <span key={idx} className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="border-t pt-4">
                <p className="font-semibold text-text">
                  {testimonial.name}, {testimonial.age}
                </p>
                <p className="text-text/60 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {metrics.map((metric, index) => (
              <div key={index}>
                <p className="text-3xl font-bold text-white mb-2">{metric.number}</p>
                <p className="text-white/80 text-sm">{metric.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-success/10 px-6 py-3 rounded-full">
            <CheckCircle className="w-5 h-5 text-success" />
            <span className="text-text font-medium">Все отзывы проверены и анонимизированы</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsSection