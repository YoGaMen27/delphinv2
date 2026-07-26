import { useEffect, useRef, useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'С какого возраста можно записать ребёнка?',
    answer:
      'Мы принимаем детей с 3 лет в группы общефизкультурного плавания и с 7 лет в спортивные группы.',
  },
  {
    question: 'Какие документы нужны для записи?',
    answer:
      'Паспорт родителя, свидетельство о рождении ребёнка, медицинская справка о допуске к занятиям в бассейне.',
  },
  {
    question: 'Сколько стоит обучение?',
    answer:
      'Групповые занятия — от 3 500 ₽/месяц. Индивидуальные занятия — от 800 ₽/час. Пробное занятие — бесплатно.',
  },
  {
    question: 'Какой режим работы бассейна?',
    answer:
      'Бассейн работает ежедневно: пн-сб с 7:00 до 22:20, вс с 9:00 до 20:20.',
  },
  {
    question: 'Есть ли пробное занятие?',
    answer:
      'Да! Первое пробное занятие в любой группе абсолютно бесплатно. Записаться можно через форму на сайте или по телефону.',
  },
  {
    question: 'Как проходит первое занятие?',
    answer:
      'На первом занятии тренер проводит ознакомительную беседу, оценивает уровень подготовки ребёнка и подбирает оптимальную группу. Родители могут присутствовать у бассейна.',
  },
  {
    question: 'Нужно ли уметь плавать перед поступлением?',
    answer:
      'Нет, мы принимаем детей с любым уровнем подготовки — от полных новичков до опытных пловцов.',
  },
  {
    question: 'Сколько человек в группе?',
    answer:
      'В среднем 6-10 человек в зависимости от возраста и уровня подготовки.',
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-[#F8FAFC] overflow-hidden"
    >
      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-[#00A8C6] opacity-[0.05]" />
      <div className="absolute bottom-20 left-20 w-24 h-24 rounded-full bg-[#F39C12] opacity-[0.05]" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#00A8C6] mb-3">
            FAQ
          </p>
          <h2
            className="font-display font-extrabold text-[#1E293B] mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            Частые вопросы
          </h2>
          <p className="font-body text-lg text-[#64748B] max-w-[600px] mx-auto">
            Ответы на самые популярные вопросы родителей и спортсменов
          </p>
        </div>

        {/* Accordion */}
        <div
          className={`max-w-[800px] mx-auto transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Accordion type="single" collapsible className="border border-[#E2E8F0] rounded-[16px] overflow-hidden">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-[#E2E8F0] last:border-b-0"
              >
                <AccordionTrigger className="px-6 py-5 font-display font-bold text-[#1E293B] text-base hover:bg-[#F1F5F9] transition-colors hover:no-underline [&>svg]:text-[#64748B] [&>svg]:size-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 font-body text-[#64748B] leading-relaxed text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
