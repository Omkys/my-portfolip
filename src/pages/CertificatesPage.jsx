import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, ExternalLink, CheckCircle } from 'lucide-react';

const certificates = [
  {
    title: 'AWS Cloud Fundamentals',
    issuer: 'Amazon Web Services',
    date: '2024',
    skills: ['AWS Support', 'AWS Cloud', 'AWS Core Services', 'Cloud Computing'],
    link: 'https://www.credly.com/badges/e3e1d99f-42ce-486a-b352-6c39e04c9092/public_url',
  },
  {
    title: 'Python Certification',
    issuer: 'Meta',
    date: '2023',
    skills: ['React', 'JavaScript', 'Frontend'],
    link: 'https://www.credly.com/users/onkar-bobde.fe3f30b9',
  },
  {
    title: 'Node.js Application Development',
    issuer: 'IBM',
    date: '2023',
    skills: ['Node.js', 'Express', 'Backend'],
    link: 'https://www.credly.com/users/onkar-bobde.fe3f30b9',
  },
  {
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2024',
    skills: ['AWS', 'Cloud Computing', 'DevOps'],
    link: 'https://www.credly.com/users/onkar-bobde.fe3f30b9',
  },
];

export default function CertificatesPage() {
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-16">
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
          <h1 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">Certificates</h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Professional certifications and credentials that reflect continuous learning.
          </p>
        </motion.div>

        <div className="mb-16 grid gap-8 md:grid-cols-2">
          {certificates.map((cert, index) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
            >
              <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                <Award className="h-12 w-12 text-blue-400" aria-hidden />
                <div className="absolute right-4 top-4 rounded-full bg-green-500 p-1.5 text-white">
                  <CheckCircle className="h-3 w-3" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-slate-700">
                    {cert.date}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h2 className="mb-2 text-xl font-bold text-slate-900">{cert.title}</h2>
                <p className="mb-4 font-medium text-slate-600">{cert.issuer}</p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
                >
                  <ExternalLink className="h-4 w-4" />
                  View credential
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h3 className="mb-4 text-2xl font-bold text-slate-900">Complete portfolio on Credly</h3>
            <p className="mx-auto mb-8 max-w-lg text-slate-600">
              Explore verified digital badges and credentials in one place.
            </p>
            <a
              href="https://www.credly.com/users/onkar-bobde.fe3f30b9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-8 py-4 font-medium text-white transition-colors hover:bg-orange-700"
            >
              <Award className="h-5 w-5" />
              Credly profile
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
