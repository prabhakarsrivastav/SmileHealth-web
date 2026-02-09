import { useNavigate, useLocation } from 'react-router-dom';
import { useLoading } from '../contexts/LoadingContext';

export const useNavigationWithLoading = () => {
  const navigate = useNavigate();
  const { pathname: currentPath, hash: currentHash } = useLocation();
  const { startLoading, stopLoading } = useLoading();

  const navigateWithLoading = (to: string, options?: { replace?: boolean }) => {
    // Check if it's a hash jump on the current page
    const [targetPath, targetHash] = to.split('#');
    const isSamePage = targetPath === '' || targetPath === currentPath || (targetPath === '/' && currentPath === '/');

    if (isSamePage && targetHash) {
      const fullHash = `#${targetHash}`;
      if (currentHash === fullHash) {
        // Already on this hash, manual scroll
        const element = document.getElementById(targetHash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      // Just navigate directly for same-page hash jumps to avoid loading overlay
      navigate(to, options);
      return;
    }

    startLoading();
    // Scroll to top immediately (unless navigating to a hash/section)
    if (!to.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Add a small delay to show the loading screen
    setTimeout(() => {
      navigate(to, options);
      // Stop loading after navigation (with a slight delay for smooth transition)
      setTimeout(() => stopLoading(), 300);
    }, 100);
  };

  return navigateWithLoading;
};
