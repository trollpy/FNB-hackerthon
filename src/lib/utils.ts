import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTemperature(temp: number): string {
  return `${Math.round(temp)}°C`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-ZA', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function getSeverityColor(severity: 'info' | 'warning' | 'danger'): string {
  switch (severity) {
    case 'info':
      return 'bg-blue-100 text-blue-800 border-blue-300';
    case 'warning':
      return 'bg-warning-100 text-warning-700 border-warning-300';
    case 'danger':
      return 'bg-danger-100 text-danger-700 border-danger-300';
  }
}