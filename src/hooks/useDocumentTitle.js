import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { titleForPath } from '../config/navigation';

export function useDocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = titleForPath(pathname);
  }, [pathname]);
}
