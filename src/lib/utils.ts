import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

/**
 * Recursively searches for and replaces old phone numbers with the standard one.
 */
export function standardizePhoneNumbers(obj: any): any {
  if (!obj) return obj;
  
  if (typeof obj === 'string') {
    // Standard phone: 613-225-0225
    // Replace: 437-913-9288, (613) 555-0123, or any other variation found
    // Specifically catching (437) 913-9288 and 437-913-9288
    return obj
      .replace(/(\+?1[-.\s]?)?\(?437\)?[-.\s]?913[-.\s]?9288/g, '613-225-0225')
      .replace(/4379139288/g, '6132250225')
      .replace(/(\+?1[-.\s]?)?\(?613\)?[-.\s]?555[-.\s]?0123/g, '613-225-0225')
      .replace(/6135550123/g, '6132250225');
  }
  
  if (Array.isArray(obj)) {
    return obj.map(standardizePhoneNumbers);
  }
  
  if (typeof obj === 'object' && obj !== null) {
    const newObj: any = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        newObj[key] = standardizePhoneNumbers(obj[key]);
      }
    }
    return newObj;
  }
  
  return obj;
}
