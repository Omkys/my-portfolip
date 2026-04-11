import { Home, User, Building2, Briefcase, Code, Award, Mail } from 'lucide-react';

/** Primary navigation — paths must match `src/routes/AppRoutes.jsx` */
export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home, path: '/' },
  { id: 'about', label: 'About', icon: User, path: '/about' },
  { id: 'experience', label: 'Experience', icon: Building2, path: '/experience' },
  { id: 'projects', label: 'Projects', icon: Briefcase, path: '/projects' },
  { id: 'skills', label: 'Skills', icon: Code, path: '/skills' },
  { id: 'certificates', label: 'Certificates', icon: Award, path: '/certificates' },
  { id: 'contact', label: 'Contact', icon: Mail, path: '/contact' },
];

const SITE = 'Onkar Bobde';

/** Browser tab titles per path */
export const ROUTE_TITLES = {
  '/': `${SITE} — Full Stack Developer`,
  '/about': `About — ${SITE}`,
  '/experience': `Experience — ${SITE}`,
  '/projects': `Projects — ${SITE}`,
  '/skills': `Skills — ${SITE}`,
  '/certificates': `Certificates — ${SITE}`,
  '/contact': `Contact — ${SITE}`,
};

export function titleForPath(pathname) {
  return ROUTE_TITLES[pathname] ?? `Page not found — ${SITE}`;
}
