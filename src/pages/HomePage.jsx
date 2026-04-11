import { motion } from 'framer-motion';
import { Download, Mail, Github, Linkedin, User, Briefcase, Code, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import profilePic from '../assets/my pic.jpg';
import toast from 'react-hot-toast';

const quickLinks = [
  { to: '/about', label: 'About', icon: User },
  { to: '/experience', label: 'Experience', icon: Briefcase },
  { to: '/skills', label: 'Skills', icon: Code },
  { to: '/certificates', label: 'Certificates', icon: Award },
];

export default function HomePage() {
  const handleResumeClick = () => {
    toast.success('Opening resume…');
    setTimeout(() => {
      window.open('/resume/Onkar-Bobde.pdf', '_blank');
    }, 400);
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden px-4 py-16 sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
      >
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-200/60 blur-3xl" />
        <div className="absolute -right-24 bottom-32 h-80 w-80 rounded-full bg-indigo-200/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.5 }}
                className="text-sm font-semibold uppercase tracking-widest text-blue-600"
              >
                Portfolio
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.55 }}
                className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                Hi, I&apos;m <span className="text-blue-600">Onkar</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.55 }}
                className="text-xl font-medium text-slate-600 sm:text-2xl"
              >
                Full Stack Developer
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.55 }}
                className="max-w-lg text-lg leading-relaxed text-slate-700"
              >
                I build scalable web applications with the MERN stack—clean architecture, thoughtful
                UI, and reliable APIs.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.55 }}
              className="flex flex-wrap gap-3"
            >
              <Link
                to="/projects"
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700 hover:shadow-xl"
              >
                View projects
              </Link>
              <button
                type="button"
                onClick={handleResumeClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800"
              >
                <Download className="h-4 w-4" />
                Resume
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl border-2 border-blue-600 px-7 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
              >
                Get in touch
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.55 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              {quickLinks.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200/80 backdrop-blur transition hover:bg-slate-50 hover:text-blue-600"
                >
                  <Icon className="h-4 w-4 text-blue-600" aria-hidden />
                  {label}
                </Link>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52, duration: 0.55 }}
              className="flex gap-3 pt-2"
            >
              <a
                href="mailto:bobdeonkar17@gmail.com"
                className="rounded-full bg-white p-3 text-slate-600 shadow-md transition hover:text-blue-600"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/Omkys"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-3 text-slate-600 shadow-md transition hover:text-slate-900"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/onkar-bobde-770354286/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white p-3 text-slate-600 shadow-md transition hover:text-blue-600"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="h-72 w-72 overflow-hidden rounded-full border-[10px] border-white shadow-2xl ring-1 ring-slate-200/80 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
                <img
                  src={profilePic}
                  alt="Onkar Bobde"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
              <div className="absolute -right-2 -top-2 -z-10 h-24 w-24 rounded-full bg-blue-100" aria-hidden />
              <div className="absolute -bottom-3 -left-3 -z-10 h-32 w-32 rounded-full bg-indigo-100" aria-hidden />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
