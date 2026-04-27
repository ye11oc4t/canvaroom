import { PresentationData } from './types';

export function encodeData(data: PresentationData): string {
  const json = JSON.stringify(data);
  const encoded = btoa(encodeURIComponent(json));
  return encoded;
}

export function decodeData(encoded: string): PresentationData | null {
  try {
    const json = decodeURIComponent(atob(encoded));
    return JSON.parse(json) as PresentationData;
  } catch {
    return null;
  }
}

export function buildViewUrl(data: PresentationData): string {
  const encoded = encodeData(data);
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/view?d=${encoded}`;
  }
  return `/view?d=${encoded}`;
}

export function getLinkIcon(url: string): string {
  if (url.includes('github')) return 'GH';
  if (url.includes('notion')) return 'No';
  if (url.includes('figma')) return 'Fi';
  if (url.includes('youtube') || url.includes('youtu.be')) return 'YT';
  if (url.includes('canva')) return 'CV';
  if (url.includes('docs.google')) return 'GD';
  if (url.includes('notion')) return 'No';
  try {
    return new URL(url).hostname.charAt(0).toUpperCase();
  } catch {
    return '?';
  }
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}
