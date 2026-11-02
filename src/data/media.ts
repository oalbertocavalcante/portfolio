import type { ImageMetadata } from 'astro';
import profile from '@/assets/images/profile.webp';
import reportAutomation from '@/assets/images/projects/report-automation.webp';
import serviceApi from '@/assets/images/projects/service-api.webp';
import vulnerabilityScanner from '@/assets/images/projects/vulnerability-scanner.webp';
import webPlatform from '@/assets/images/projects/web-platform.webp';

const projects: Record<string, ImageMetadata> = {
  'web-platform': webPlatform,
  'service-api': serviceApi,
  'vulnerability-scanner': vulnerabilityScanner,
  'report-automation': reportAutomation,
};

const testimonials: Record<string, ImageMetadata> = {};

export const media = {
  profile,
  projects,
  testimonials,
};
