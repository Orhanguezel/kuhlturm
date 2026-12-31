import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// Sunucu iç adresten okur: genel adresin kısa önbelleği, kayıttan hemen sonra yenilenen sayfaya eski veriyi verir.
export const API_BASE_URL = typeof window === 'undefined'
  ? process.env.API_INTERNAL_URL || 'http://127.0.0.1:8089/api'
  : process.env.NEXT_PUBLIC_API_URL ?? '/api';
