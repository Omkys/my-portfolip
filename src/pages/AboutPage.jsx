import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code, Coffee, Lightbulb, Target, Users } from 'lucide-react';

export default function AboutPage() {
  const highlights = [
    {
      icon: Code,
      title: 'Full Stack Development',
      description: 'Expertise in MERN stack with modern development practices',
    },
    {
      icon: Lightbulb,
      title: 'Problem Solver',
      description: 'Passionate about finding elegant solutions to complex challenges',
    },
    {
      icon: Target,
      title: 'Goal Oriented',
      description: 'Focused on delivering high-quality, scalable applications',
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborative approach with excellent communication skills',
    },
  ];

  return (
    <section className="bg-white px-4 py-20 dark:bg-gray-900">
      <div className="mx-auto mb-8 max-w-6xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to home
        </Link>
      </div>

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-300"
          >
            <Coffee className="h-4 w-4" />
            Get to know me
          </motion.div>
          <h1 className="mb-6 text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            About <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">me</span>
          </h1>
        </motion.div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Hi, I&apos;m Onkar Bobde</h2>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-gray-300">
                A passionate Full Stack Developer with expertise in the MERN stack. I love creating scalable web
                applications that solve real-world problems and provide exceptional user experiences.
              </p>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-gray-300">
                My journey in web development started with curiosity and has evolved into a deep passion for clean
                code, modern UI/UX design, and continuous learning.
              </p>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-gray-300">
                When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open-source
                projects, or sharing knowledge with the developer community.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-gray-800">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">2+</div>
                <div className="text-sm text-slate-600 dark:text-gray-400">Years experience</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-gray-800">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">10+</div>
                <div className="text-sm text-slate-600 dark:text-gray-400">Projects completed</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="space-y-6"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.08, duration: 0.45 }}
                  className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-lg transition-shadow hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900">
                      <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-slate-600 dark:text-gray-300">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="rounded-3xl bg-gradient-to-r from-blue-50 to-indigo-50 p-8 dark:from-blue-900/20 dark:to-indigo-900/20">
            <h3 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">Let&apos;s work together</h3>
            <p className="mx-auto mb-6 max-w-2xl text-slate-600 dark:text-gray-300">
              I&apos;m always interested in new opportunities and exciting projects. Let&apos;s discuss how we can bring
              your ideas to life.
            </p>
            <Link
              to="/contact"
              className="inline-block rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:from-blue-700 hover:to-indigo-700"
            >
              Get in touch
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
