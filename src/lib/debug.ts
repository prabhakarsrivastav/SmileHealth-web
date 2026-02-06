// Debug utility for frontend debugging
export const debug = {
  log: (component: string, message: string, data?: any) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[${component}] ${message}`, data || '');
    }
  },
  error: (component: string, message: string, error?: any) => {
    if (process.env.NODE_ENV === 'development') {
      console.error(`[${component}] ${message}`, error || '');
    }
  },
  warn: (component: string, message: string, data?: any) => {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[${component}] ${message}`, data || '');
    }
  }
};
