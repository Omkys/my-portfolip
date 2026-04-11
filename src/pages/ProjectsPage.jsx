import { motion } from 'framer-motion';
import { ExternalLink, Github, Calendar, Code, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'College Event Management System',
    description:
      'Full-stack MERN application for college event management with real-time notifications, user registration, and comprehensive admin dashboard.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
    github: 'https://github.com/Omkys/Eventhub',
    demo: 'https://eventhub-neon.vercel.app/',
    featured: true,
    year: '2024',
  },
  {
    id: 2,
    title: 'Advanced TODO Application',
    description:
      'Task management platform with CRUD operations, priority systems, and user authentication. Built with modern React patterns.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Zod'],
    github: 'https://github.com/Omkys/TODO-app',
    demo: 'https://todo-app.vercel.app',
    year: '2024',
  },
  {
    id: 3,
    title: 'Digital Payment Platform',
    description:
      'Secure payment application with wallet management, transaction history, and encrypted payment processing.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
    github: 'https://github.com/Omkys/payment-platform',
    demo: 'https://payment-app.vercel.app',
    year: '2023',
  },
  {
    id: 4,
    title: 'Personal Blog Platform',
    description:
      'Content management system with rich text editing, responsive design, and SEO optimization features.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/Omkys/blog-platform',
    demo: 'https://blog-platform.vercel.app',
    year: '2023',
  },
];

export default function ProjectsPage() {
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-white px-4 py-16">
      <div className="mx-auto mb-8 max-w-6xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-medium text-slate-600 transition-colors hover:text-blue-600"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to home
        </Link>
      </div>

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">Projects</h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            A collection of work showcasing full-stack development, modern tooling, and product thinking.
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-500 hover:shadow-xl ${
                project.featured ? 'ring-2 ring-blue-500/20' : ''
              }`}
            >
              <div className="grid gap-0 md:grid-cols-2">
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 md:h-80">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Code className="h-16 w-16 text-blue-300" aria-hidden />
                  </div>
                  <div className="absolute left-4 top-4">
                    <span className="rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-slate-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  {project.featured && (
                    <div className="absolute right-4 top-4">
                      <div className="flex items-center gap-1 rounded-full bg-blue-600 px-3 py-1 text-sm font-medium text-white">
                        <Star className="h-3 w-3" />
                        Featured
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-slate-700">
                      <Calendar className="h-3 w-3" />
                      {project.year}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-8 md:p-10">
                  <h2 className="mb-4 text-2xl font-bold text-slate-900 transition-colors group-hover:text-blue-600 md:text-3xl">
                    {project.title}
                  </h2>
                  <p className="mb-6 leading-relaxed text-slate-600">{project.description}</p>
                  <div className="mb-8 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-medium text-white transition-colors hover:bg-slate-800"
                    >
                      <Github className="h-4 w-4" />
                      View code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-16 border-t border-slate-200 pt-12 text-center"
        >
          <h3 className="mb-4 text-2xl font-bold text-slate-900">Want to see more?</h3>
          <p className="mx-auto mb-8 max-w-lg text-slate-600">
            Visit my GitHub for additional projects and open-source contributions.
          </p>
          <a
            href="https://github.com/Omkys"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-8 py-4 font-medium text-white transition-colors hover:bg-slate-800"
          >
            <Github className="h-5 w-5" />
            GitHub profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
