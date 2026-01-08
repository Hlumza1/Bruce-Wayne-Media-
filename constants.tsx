
import React from 'react';
import { Service, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'AI Strategy', href: '#ai-planner' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Google Ads Management',
    description: 'Data-driven search and display campaigns designed for maximum ROI and precision scaling.',
    icon: 'fa-magnifying-glass-chart',
    color: 'text-blue-400'
  },
  {
    id: '2',
    title: 'Bespoke Web Systems',
    description: 'High-performance, custom-coded websites that convert traffic into high-value clients.',
    icon: 'fa-code',
    color: 'text-white'
  }
];
