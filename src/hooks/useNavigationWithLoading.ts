import { useNavigate } from 'react-router-dom';
import { useLoading } from '../contexts/LoadingContext';

export const useNavigationWithLoading = () => {
  const navigate = useNavigate();
  const { startLoading, stopLoading } = useLoading();

  const navigateWithLoading = (to: string, options?: { replace?: boolean }) => {
    startLoading();
    // Scroll to top immediately
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Add a small delay to show the loading screen
    setTimeout(() => {
      navigate(to, options);
      // Stop loading after navigation (with a slight delay for smooth transition)
      setTimeout(() => stopLoading(), 300);
    }, 100);
  };

  return navigateWithLoading;
};
