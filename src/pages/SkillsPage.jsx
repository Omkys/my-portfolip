import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
  FaDocker,
  FaNodeJs,
  FaGithub,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiZod,
  SiPostman,
  SiTypescript,
  SiPostgresql,
  SiPrisma,
  SiCloudflare,
  SiFigma,
  SiSupabase,
  SiNextdotjs,
} from 'react-icons/si';

const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React', icon: FaReact, color: 'text-blue-500' },
      { name: 'Next.js', icon: SiNextdotjs, color: 'text-slate-900' },
      { name: 'JavaScript', icon: FaJsSquare, color: 'text-yellow-500' },
      { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600' },
      { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500' },
      { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-600' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-500' },
      { name: 'Figma', icon: SiFigma, color: 'text-pink-500' },
    ],
  },
  {
    title: 'Backend Development',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, color: 'text-green-600' },
      { name: 'Express.js', icon: SiExpress, color: 'text-gray-700' },
      { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-700' },
      { name: 'Supabase', icon: SiSupabase, color: 'text-emerald-500' },
      { name: 'Prisma ORM', icon: SiPrisma, color: 'text-gray-800' },
      { name: 'Zod', icon: SiZod, color: 'text-purple-600' },
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'Git', icon: FaGitAlt, color: 'text-red-600' },
      { name: 'GitHub', icon: FaGithub, color: 'text-gray-800' },
      { name: 'Docker', icon: FaDocker, color: 'text-blue-600' },
      { name: 'Postman', icon: SiPostman, color: 'text-orange-600' },
      { name: 'Cloudflare', icon: SiCloudflare, color: 'text-orange-500' },
    ],
  },
];

const learning = [
  { name: 'AWS', icon: '☁️' },
  { name: 'GraphQL', icon: '🔗' },
  { name: 'Redis', icon: '🔴' },
  { name: 'Kubernetes', icon: '🚢' },
];

export default function SkillsPage() {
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
          <h1 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">Skills & expertise</h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Technologies and tools I use to build modern, scalable applications.
          </p>
        </motion.div>

        <div className="mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: categoryIndex * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="mb-8 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl">
                  {categoryIndex === 0 ? '🎨' : categoryIndex === 1 ? '⚙️' : '🛠️'}
                </div>
                <h2 className="text-xl font-bold text-slate-900">{category.title}</h2>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3">
                    <skill.icon className={`text-lg ${skill.color}`} />
                    <span className="font-medium text-slate-800">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="rounded-2xl border border-slate-200 bg-white p-8"
        >
          <div className="mb-8 text-center">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">Currently learning</h2>
            <p className="text-slate-600">Expanding my expertise with emerging technologies</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {learning.map((tech) => (
              <div
                key={tech.name}
                className="rounded-lg bg-slate-50 p-4 text-center transition-colors hover:bg-blue-50"
              >
                <div className="mb-2 text-2xl">{tech.icon}</div>
                <span className="text-sm font-medium text-slate-700">{tech.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
