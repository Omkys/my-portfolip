import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, Calendar, ExternalLink, Code2 } from 'lucide-react';

const experiences = [
  {
    role: 'Software Developer Intern',
    company: 'JBB Technologies',
    duration: "Jan'2026 – Present",
    type: 'Internship',
    color: 'blue',
    points: [
      'Designed and developed scalable ERP modules (Vendor Master, PO/PR) using the MERN stack with PostgreSQL and Prisma, focusing on performance, reliability, and modular system architecture.',
      'Engineered secure and scalable RESTful APIs using Node.js and Express.js, implementing JWT-based authentication and role-based access control (RBAC) to ensure system security and access isolation.',
      'Designed normalized PostgreSQL database schemas and optimized Prisma ORM queries to improve query performance, data integrity, and scalability under concurrent workloads.',
      'Developed reusable React.js components with advanced search and filtering capabilities, improving frontend performance and delivering a responsive, user-friendly interface.',
      'Applied software engineering best practices across the SDLC, including requirement analysis, coding standards, testing, code reviews, version control, and deployment workflows.',
      'Collaborated in an Agile development environment, contributing to sprint planning, technical design discussions, and iterative delivery of production-ready features.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT', 'RBAC', 'MongoDB'],
  },
  {
    role: 'Freelance Full Stack Developer',
    company: 'Self-Employed',
    duration: "Apr'2026 – Present",
    type: 'Freelance',
    color: 'violet',
    projects: [
      {
        name: 'Mess Management System',
        client: 'Ruchira Foods',
        date: "June'2026",
        live: 'https://ruchira-foods.vercel.app/',
        points: [
          'Developed a responsive admin dashboard for a restaurant and mess management system featuring Dine-In, Takeaway, and Delivery workflows.',
          'Built customer, POS billing, receipt generation, order tracking, and monthly subscription management using React.js, Supabase PostgreSQL, and Tailwind CSS.',
        ],
        tech: ['React.js', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
      },
      {
        name: 'Lawn Booking Website',
        client: 'Raj Lawns',
        date: "Apr'2026",
        live: 'https://lawn-rho.vercel.app/',
        points: [
          'Developed a responsive website for a lawn/event venue showcasing services, galleries, and booking information using React.js and Tailwind CSS.',
          'Implemented dynamic content management for services, images, and contact information while optimizing performance across desktop and mobile devices.',
        ],
        tech: ['React.js', 'Tailwind CSS', 'Supabase'],
      },
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Sai Global Academy',
    duration: "Jan'25 – Mar'25",
    type: 'Contract',
    color: 'indigo',
    points: [
      'Developed responsive and scalable frontend interfaces using React.js and Tailwind CSS, ensuring cross-device compatibility and optimized user experience.',
      'Contributed to a production-grade web application (mm99), working on frontend features, API integration, and deployment workflows in a real-world development environment.',
    ],
    tech: ['React.js', 'Tailwind CSS', 'TypeScript', 'Prisma', 'PostgreSQL'],
  },
];

const colorMap = {
  blue: {
    badge: 'bg-blue-100 text-blue-700',
    dot: 'bg-blue-600',
    border: 'border-blue-200',
    icon: 'bg-blue-100 text-blue-600',
    tag: 'bg-blue-50 text-blue-700',
    projectCard: 'bg-blue-50/50 border-blue-100',
    liveBtn: 'bg-blue-600 hover:bg-blue-700',
  },
  violet: {
    badge: 'bg-violet-100 text-violet-700',
    dot: 'bg-violet-600',
    border: 'border-violet-200',
    icon: 'bg-violet-100 text-violet-600',
    tag: 'bg-violet-50 text-violet-700',
    projectCard: 'bg-violet-50/50 border-violet-100',
    liveBtn: 'bg-violet-600 hover:bg-violet-700',
  },
  indigo: {
    badge: 'bg-indigo-100 text-indigo-700',
    dot: 'bg-indigo-600',
    border: 'border-indigo-200',
    icon: 'bg-indigo-100 text-indigo-600',
    tag: 'bg-indigo-50 text-indigo-700',
    projectCard: 'bg-indigo-50/50 border-indigo-100',
    liveBtn: 'bg-indigo-600 hover:bg-indigo-700',
  },
};

export default function ExperiencePage() {
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-white px-4 py-16">
      <div className="mx-auto mb-8 max-w-4xl">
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

      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">Experience</h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            My professional journey building real-world, production-grade applications.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-0 left-6 top-0 hidden w-0.5 bg-slate-200 sm:block" aria-hidden />

          <div className="space-y-10">
            {experiences.map((exp, index) => {
              const c = colorMap[exp.color];
              return (
                <motion.div
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="relative sm:pl-16"
                >
                  <div
                    className={`absolute left-4 top-6 hidden h-4 w-4 rounded-full border-4 border-white shadow sm:block ${c.dot}`}
                    aria-hidden
                  />

                  <div className={`rounded-2xl border bg-white p-8 shadow-md transition-shadow duration-300 hover:shadow-xl ${c.border}`}>
                    {/* Header */}
                    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${c.icon}`}>
                          <Briefcase className="h-6 w-6" />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-slate-900">{exp.role}</h2>
                          <p className="font-semibold text-slate-700">{exp.company}</p>
                          <span className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                            <Calendar className="h-3.5 w-3.5" />
                            {exp.duration}
                          </span>
                        </div>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${c.badge}`}>{exp.type}</span>
                    </div>

                    {/* Freelance: project cards */}
                    {exp.projects ? (
                      <div className="space-y-5">
                        {exp.projects.map((proj, pi) => (
                          <div key={pi} className={`rounded-xl border p-5 ${c.projectCard}`}>
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <div className="flex items-center gap-2">
                                  <Code2 className={`h-4 w-4 ${c.icon.split(' ')[1]}`} />
                                  <h3 className="font-bold text-slate-900">{proj.name}</h3>
                                  <span className="text-sm text-slate-500">— {proj.client}</span>
                                </div>
                                <span className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                                  <Calendar className="h-3 w-3" />
                                  {proj.date}
                                </span>
                              </div>
                              <a
                                href={proj.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-sm font-medium text-white transition-colors ${c.liveBtn}`}
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                Live
                              </a>
                            </div>
                            <ul className="mb-4 space-y-2">
                              {proj.points.map((pt, i) => (
                                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
                                  <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${c.dot}`} />
                                  {pt}
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-2">
                              {proj.tech.map((t, i) => (
                                <span key={i} className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${c.tag}`}>{t}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <>
                        <ul className="mb-6 space-y-3">
                          {exp.points.map((point, i) => (
                            <li key={i} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                              <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${c.dot}`} />
                              {point}
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {exp.tech.map((t, i) => (
                            <span key={i} className={`rounded-full px-3 py-1 text-xs font-medium ${c.tag}`}>{t}</span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
