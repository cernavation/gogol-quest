import { useCallback, useEffect, useState } from 'react';

export function normalizePath(rawPath: string): string {
  if (!rawPath) return '/';
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function navigateTo(rawTarget: string, replace = false): void {
  const [pathPart, queryPart] = rawTarget.split('?');
  const targetPath = normalizePath(pathPart);
  const fullTarget = queryPart ? `${targetPath}?${queryPart}` : targetPath;
  const currentFull = `${normalizePath(window.location.pathname)}${window.location.search}`;
  if (fullTarget === currentFull) return;

  if (replace) {
    window.history.replaceState({}, '', fullTarget);
  } else {
    window.history.pushState({}, '', fullTarget);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function usePathname(): string {
  const [pathname, setPathname] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPop = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return pathname;
}

export function useNavigate() {
  return useCallback((path: string, replace = false) => {
    navigateTo(path, replace);
  }, []);
}
