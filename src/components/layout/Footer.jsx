import { Heart, Mail, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../../config/navigation';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-12 mt-auto border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-2">
              Onkar Bobde
            </h3>
            <p className="text-slate-400 text-sm">Full Stack Developer</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3 text-center md:text-left">
              On this site
            </p>
            <nav className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex justify-center md:justify-end gap-3">
            <a
              href="mailto:bobdeonkar17@gmail.com"
              className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors group"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://github.com/Omkys"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center transition-colors group"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/in/onkar-bobde-770354286/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors group"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-slate-500 text-sm">&copy; {new Date().getFullYear()} Onkar Bobde. All rights reserved.</p>
          <p className="text-slate-600 text-xs flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 shrink-0" /> using React
          </p>
        </div>
      </div>
    </footer>
  );
}
