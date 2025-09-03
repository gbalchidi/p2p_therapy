import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-primary/10">
      <div className="container-custom py-16 px-6 sm:px-8 lg:px-12">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Вернуться на главную
        </Link>
        
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 sm:p-12 shadow-lg">
          <h1 className="text-3xl sm:text-4xl font-bold text-text mb-8">
            Условия использования P2P Therapy
          </h1>
          
          <div className="prose prose-lg max-w-none text-text/80">
            <p className="text-sm text-text/60 mb-6">
              Дата последнего обновления: {new Date().toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">1. Общие положения</h2>
              <p className="mb-4">
                P2P Therapy — это платформа анонимной эмоциональной поддержки, соединяющая людей с похожим жизненным опытом.
                Используя наш Telegram-бот @PeerConnectBot и связанные услуги, вы соглашаетесь с настоящими условиями.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">2. Описание сервиса</h2>
              <p className="mb-4">
                Мы предоставляем платформу для анонимного общения между пользователями через Telegram-бота.
                P2P Therapy НЕ является заменой профессиональной психологической помощи.
              </p>
              <p className="mb-4">
                При серьезных психологических проблемах рекомендуем обратиться к квалифицированному специалисту.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">3. Анонимность и конфиденциальность</h2>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Все общение происходит анонимно через бота-посредника</li>
                <li>Мы соединяем пользователей на расстоянии минимум 500 км друг от друга</li>
                <li>Личные данные не передаются собеседникам</li>
                <li>История сообщений хранится только на вашем устройстве</li>
                <li>Вы можете сменить собеседника в любой момент</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">4. Правила общения</h2>
              <p className="mb-4">При использовании сервиса запрещено:</p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Оскорбление, травля и любые формы агрессии</li>
                <li>Передача личных контактных данных</li>
                <li>Продвижение товаров и услуг</li>
                <li>Незаконная деятельность</li>
                <li>Спам и флуд</li>
              </ul>
              <p className="mb-4">
                Нарушители блокируются без возможности восстановления доступа.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">5. Тарифы и оплата</h2>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Первые 5 сессий предоставляются бесплатно</li>
                <li>Тариф "Антикризис" — 690₽/месяц (20 сессий)</li>
                <li>Тариф "Безлимит" — 1990₽/месяц (неограниченные сессии)</li>
                <li>Оплата производится через защищенные платежные системы</li>
                <li>Подписку можно отменить в любой момент</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">6. Возврат средств</h2>
              <p className="mb-4">
                Возврат средств осуществляется за неиспользованный период при отмене подписки.
                Для возврата обратитесь в поддержку через бота @PeerConnectBot.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">7. Ограничение ответственности</h2>
              <p className="mb-4">
                P2P Therapy не несет ответственности за:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Содержание общения между пользователями</li>
                <li>Психологическое состояние пользователей</li>
                <li>Результаты использования платформы</li>
                <li>Действия пользователей вне платформы</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">8. Возрастные ограничения</h2>
              <p className="mb-4">
                Сервис предназначен для лиц старше 18 лет. 
                Регистрируясь, вы подтверждаете, что вам исполнилось 18 лет.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">9. Изменение условий</h2>
              <p className="mb-4">
                Мы оставляем за собой право изменять настоящие условия.
                О важных изменениях мы уведомим пользователей через Telegram-бот за 30 дней.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">10. Контакты</h2>
              <p className="mb-4">
                По всем вопросам обращайтесь в поддержку через бота @PeerConnectBot
              </p>
              <p className="mb-4">
                Время ответа: в течение 48 часов
              </p>
            </section>

            <div className="bg-primary/10 rounded-xl p-6 mt-12">
              <p className="text-center text-sm text-text/70">
                Используя P2P Therapy, вы соглашаетесь с настоящими условиями использования
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}