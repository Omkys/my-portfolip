import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react';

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
    ring: 'ring-blue-500',
  },
  indigo: {
    badge: 'bg-indigo-100 text-indigo-700',
    dot: 'bg-indigo-600',
    border: 'border-indigo-200',
    icon: 'bg-indigo-100 text-indigo-600',
    tag: 'bg-indigo-50 text-indigo-700',
    ring: 'ring-indigo-500',
  },
};

export default function Experience() {
  return (
    <section className="min-h-screen py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Experience</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My professional journey building real-world, production-grade applications.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200 hidden sm:block" />

          <div className="space-y-10">
            {experiences.map((exp, index) => {
              const c = colorMap[exp.color];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-4 top-6 w-4 h-4 rounded-full ${c.dot} border-4 border-white shadow hidden sm:block`} />

                  <div className={`bg-white rounded-2xl border ${c.border} shadow-md hover:shadow-xl transition-shadow duration-300 p-8`}>
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${c.icon}`}>
                          <Briefcase className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                          <p className="text-gray-700 font-semibold">{exp.company}</p>
                          <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500">
                            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{exp.duration}</span>
                            {exp.liveProject && (
                              <a
                                href={exp.liveProject.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-blue-600 hover:underline"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Live: {exp.liveProject.label}
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${c.badge}`}>{exp.type}</span>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-3 mb-6">
                      {exp.points.map((point, i) => (
                        <li key={i} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
                          {point}
                        </li>
                      ))}
                    </ul>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t, i) => (
                        <span key={i} className={`text-xs font-medium px-3 py-1 rounded-full ${c.tag}`}>{t}</span>
                      ))}
                    </div>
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
