'use client';

import { useState } from 'react';

interface Quiz {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: 'html' | 'css';
}

interface FAQ {
  question: string;
  answer: string;
}

const quizzes: Quiz[] = [
  {
    id: 1,
    question: 'What does HTML stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Tech Modern Language',
      'Home Tool Markup Language',
      'Hyperlinks and Text Markup Language'
    ],
    correctAnswer: 0,
    category: 'html'
  },
  {
    id: 2,
    question: 'Which HTML tag is used for the largest heading?',
    options: ['<head>', '<h6>', '<h1>', '<heading>'],
    correctAnswer: 2,
    category: 'html'
  },
  {
    id: 3,
    question: 'What is the correct HTML element for inserting a line break?',
    options: ['<break>', '<br>', '<lb>', '<newline>'],
    correctAnswer: 1,
    category: 'html'
  },
  {
    id: 4,
    question: 'What does CSS stand for?',
    options: [
      'Creative Style Sheets',
      'Cascading Style Sheets',
      'Computer Style Sheets',
      'Colorful Style Sheets'
    ],
    correctAnswer: 1,
    category: 'css'
  },
  {
    id: 5,
    question: 'Which CSS property is used to change the text color?',
    options: ['text-color', 'font-color', 'color', 'text-style'],
    correctAnswer: 2,
    category: 'css'
  },
  {
    id: 6,
    question: 'How do you make text bold in CSS?',
    options: ['font-weight: bold;', 'text-style: bold;', 'font: bold;', 'text-weight: bold;'],
    correctAnswer: 0,
    category: 'css'
  }
];

const faqs: FAQ[] = [
  {
    question: 'What is the Claude Project?',
    answer: 'The Claude Project is an interactive learning platform designed to help you master HTML and CSS fundamentals through engaging quizzes and comprehensive resources.'
  },
  {
    question: 'How do the quizzes work?',
    answer: 'Each quiz presents multiple-choice questions about HTML or CSS. Select your answer and get instant feedback. You can filter quizzes by category to focus on specific topics.'
  },
  {
    question: 'Are the quizzes suitable for beginners?',
    answer: 'Yes! Our quizzes cover fundamental concepts and are perfect for beginners. They also serve as great refreshers for more experienced developers.'
  },
  {
    question: 'Can I track my progress?',
    answer: 'Currently, quiz results are displayed immediately after each question. Progress tracking features may be added in future updates.'
  },
  {
    question: 'How often is the content updated?',
    answer: 'We regularly review and update our quiz questions to ensure they reflect current best practices and standards in web development.'
  },
  {
    question: 'Is this platform free to use?',
    answer: 'Yes, the Claude Project is completely free to use. Our goal is to make quality web development education accessible to everyone.'
  }
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'html' | 'css'>('all');
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const filteredQuizzes = selectedCategory === 'all'
    ? quizzes
    : quizzes.filter(q => q.category === selectedCategory);

  const startQuiz = (quiz: Quiz) => {
    setCurrentQuiz(quiz);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    setShowResult(true);
  };

  const resetQuiz = () => {
    setCurrentQuiz(null);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            Claude Project
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Master HTML & CSS through interactive quizzes
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Level Up Your Web Development Skills
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Test your knowledge with our carefully crafted HTML and CSS quizzes.
            Learn, practice, and become a web development expert.
          </p>
        </section>

        {/* Quizzes Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
              Interactive Quizzes
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedCategory('html')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === 'html'
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                HTML
              </button>
              <button
                onClick={() => setSelectedCategory('css')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === 'css'
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                CSS
              </button>
            </div>
          </div>

          {!currentQuiz ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredQuizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all p-6 border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        quiz.category === 'html'
                          ? 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
                          : 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                      }`}
                    >
                      {quiz.category.toUpperCase()}
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {quiz.question}
                  </h4>
                  <button
                    onClick={() => startQuiz(quiz)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-all"
                  >
                    Start Quiz
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 max-w-3xl mx-auto border border-gray-200 dark:border-gray-700">
              <div className="mb-6">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    currentQuiz.category === 'html'
                      ? 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
                      : 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                  }`}
                >
                  {currentQuiz.category.toUpperCase()}
                </span>
              </div>
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {currentQuiz.question}
              </h4>
              <div className="space-y-3 mb-6">
                {currentQuiz.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      showResult
                        ? index === currentQuiz.correctAnswer
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                          : index === selectedAnswer
                          ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                          : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900'
                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                    }`}
                  >
                    <span className="text-gray-900 dark:text-white font-medium">
                      {option}
                    </span>
                    {showResult && index === currentQuiz.correctAnswer && (
                      <span className="ml-2 text-green-600 dark:text-green-400 font-bold">✓</span>
                    )}
                    {showResult && index === selectedAnswer && index !== currentQuiz.correctAnswer && (
                      <span className="ml-2 text-red-600 dark:text-red-400 font-bold">✗</span>
                    )}
                  </button>
                ))}
              </div>
              {showResult && (
                <div
                  className={`p-4 rounded-lg mb-6 ${
                    selectedAnswer === currentQuiz.correctAnswer
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                  }`}
                >
                  <p className="font-semibold">
                    {selectedAnswer === currentQuiz.correctAnswer
                      ? 'Correct! Well done!'
                      : 'Incorrect. Keep practicing!'}
                  </p>
                </div>
              )}
              <button
                onClick={resetQuiz}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-lg transition-all"
              >
                Back to Quizzes
              </button>
            </div>
          )}
        </section>

        {/* FAQ Section */}
        <section className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Frequently Asked Questions
          </h3>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all"
                >
                  <span className="font-semibold text-gray-900 dark:text-white pr-4">
                    {faq.question}
                  </span>
                  <span
                    className={`text-2xl text-blue-600 dark:text-blue-400 transition-transform ${
                      openFaqIndex === index ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                {openFaqIndex === index && (
                  <div className="px-6 pb-6 text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="text-center py-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Start Learning?
          </h3>
          <p className="text-blue-100 mb-6 text-lg">
            Choose a quiz above and test your knowledge today!
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* About Section */}
            <div>
              <h4 className="text-white text-lg font-bold mb-4">Claude Project</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your interactive platform for mastering HTML and CSS through engaging quizzes and practical learning.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#quizzes" className="text-gray-400 hover:text-white transition-colors">
                    All Quizzes
                  </a>
                </li>
                <li>
                  <a href="#html" className="text-gray-400 hover:text-white transition-colors">
                    HTML Quizzes
                  </a>
                </li>
                <li>
                  <a href="#css" className="text-gray-400 hover:text-white transition-colors">
                    CSS Quizzes
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-gray-400 hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-white text-lg font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    HTML Documentation
                  </a>
                </li>
                <li>
                  <a href="https://developer.mozilla.org/en-US/docs/Web/CSS" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    CSS Documentation
                  </a>
                </li>
                <li>
                  <a href="https://www.w3schools.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    W3Schools
                  </a>
                </li>
                <li>
                  <a href="https://css-tricks.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                    CSS-Tricks
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div>
              <h4 className="text-white text-lg font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                &copy; 2026 Claude Project. All rights reserved. Built with Next.js and Tailwind CSS.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  <span className="sr-only">GitHub</span>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                  <span className="sr-only">Twitter</span>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" clipRule="evenodd" />
                  </svg>
                  <span className="sr-only">Dribbble</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
