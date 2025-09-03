import React from 'react'
import Link from 'next/link'
import { ArrowLeft, Shield, Lock, Eye, Database } from 'lucide-react'

export default function PrivacyPage() {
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
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-lg">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-text">
                Политика конфиденциальности
              </h1>
            </div>
            
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 mb-8">
              <p className="text-lg font-medium text-text">
                🔒 Ваша анонимность — наш главный приоритет
              </p>
              <p className="text-text/70 mt-2">
                P2P Therapy создан для максимальной защиты вашей личности и данных
              </p>
            </div>

            <div className="prose prose-lg max-w-none text-text/80 space-y-8">
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-text m-0">1. Какие данные мы собираем</h2>
                </div>
                <div className="pl-9 space-y-3">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h3 className="font-semibold text-text mb-2">Минимальные данные для работы сервиса:</h3>
                    <ul className="list-disc pl-6 space-y-1 text-text/70">
                      <li>Telegram ID (для входа в бот)</li>
                      <li>Выбранные темы для обсуждения</li>
                      <li>Часовой пояс (для корректного времени)</li>
                      <li>Статус подписки</li>
                    </ul>
                  </div>
                  <div className="bg-red-50 p-4 rounded-xl">
                    <h3 className="font-semibold text-text mb-2">Что мы НЕ собираем:</h3>
                    <ul className="list-disc pl-6 space-y-1 text-text/70">
                      <li>Ваше настоящее имя</li>
                      <li>Номер телефона</li>
                      <li>Геолокацию</li>
                      <li>IP-адрес</li>
                      <li>Содержание ваших диалогов</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-text m-0">2. Как обеспечивается анонимность</h2>
                </div>
                <div className="pl-9 space-y-3">
                  <div className="bg-primary/5 p-4 rounded-xl">
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">✓</span>
                        <span>Общение происходит через бота-посредника — собеседники не видят контакты друг друга</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">✓</span>
                        <span>Минимум 500 км между собеседниками — исключаем случайные встречи</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">✓</span>
                        <span>Нет профилей и фотографий — только анонимные никнеймы</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">✓</span>
                        <span>Сообщения не сохраняются на наших серверах</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-semibold text-text m-0">3. Хранение и защита данных</h2>
                </div>
                <div className="pl-9 space-y-3">
                  <p className="text-text/80">
                    Все данные хранятся в зашифрованном виде на защищенных серверах.
                    Мы используем современные методы шифрования для защиты вашей информации.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <h3 className="font-semibold text-text mb-2">Срок хранения:</h3>
                    <ul className="list-disc pl-6 space-y-1 text-text/70">
                      <li>Данные аккаунта — пока вы используете сервис</li>
                      <li>История платежей — 3 года (по закону)</li>
                      <li>Сообщения — не сохраняются на серверах</li>
                      <li>При удалении аккаунта — все данные удаляются в течение 30 дней</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text mb-4">4. Использование данных</h2>
                <div className="space-y-3">
                  <p>Мы используем ваши данные исключительно для:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Подбора подходящих собеседников по темам и расстоянию</li>
                    <li>Управления подпиской и доступом к функциям</li>
                    <li>Улучшения алгоритмов подбора собеседников</li>
                    <li>Предотвращения нарушений и блокировки нарушителей</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text mb-4">5. Передача данных третьим лицам</h2>
                <div className="bg-red-50 p-4 rounded-xl mb-4">
                  <p className="font-semibold text-text mb-2">Мы НИКОГДА не передаем ваши данные:</p>
                  <ul className="list-disc pl-6 space-y-1 text-text/70">
                    <li>Рекламным компаниям</li>
                    <li>Партнерам для маркетинга</li>
                    <li>Другим пользователям</li>
                  </ul>
                </div>
                <p className="text-text/80">
                  Исключение: передача данных по запросу правоохранительных органов в соответствии с законодательством РФ.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text mb-4">6. Cookies и аналитика</h2>
                <p>
                  Мы используем минимальные cookies для работы сайта и Umami Analytics для понимания использования сервиса.
                  Umami не собирает личные данные и соответствует GDPR.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text mb-4">7. Ваши права</h2>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="font-semibold text-text mb-3">Вы имеете право:</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-success mt-1">✓</span>
                      <span>Запросить все данные, которые мы о вас храним</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-success mt-1">✓</span>
                      <span>Удалить свой аккаунт и все связанные данные</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-success mt-1">✓</span>
                      <span>Изменить или обновить свои данные</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-success mt-1">✓</span>
                      <span>Отказаться от аналитики</span>
                    </li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text mb-4">8. Защита детей</h2>
                <p>
                  P2P Therapy предназначен для лиц старше 18 лет.
                  Мы не собираем данные несовершеннолетних намеренно.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text mb-4">9. Изменения в политике</h2>
                <p>
                  При изменении политики конфиденциальности мы уведомим всех пользователей через Telegram-бот за 30 дней.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-text mb-4">10. Контакты для вопросов</h2>
                <div className="bg-primary/10 p-6 rounded-xl">
                  <p className="text-text mb-2">По вопросам конфиденциальности:</p>
                  <p className="font-medium text-primary">
                    Поддержка в боте: @PeerConnectBot
                  </p>
                  <p className="text-text/70 text-sm mt-4">
                    Мы отвечаем на запросы в течение 48 часов
                  </p>
                </div>
              </section>

              <div className="mt-12 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl">
                <p className="text-sm text-text/70 text-center">
                  Дата последнего обновления: {new Date().toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
                <p className="text-xs text-text/50 text-center mt-2">
                  Версия документа: 1.0
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}