import { 
  Globe, 
  Smartphone, 
  Video, 
  Code, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Cpu,
  Gamepad2,
  ShoppingBag
} from 'lucide-react';
import { NavLink, ServiceItem, PortfolioItem, SocialLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Websites',
    description: 'Custom, responsive sites that engage users and drive conversions using modern frameworks.',
    icon: Globe,
    color: 'text-cyan-400'
  },
  {
    id: 's2',
    title: 'Web Apps',
    description: 'Powerful, scalable SaaS applications designed for seamless online experiences and heavy workloads.',
    icon: Code,
    color: 'text-blue-500'
  },
  {
    id: 's3',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile solutions for iOS and Android that put your business in customers pockets.',
    icon: Smartphone,
    color: 'text-purple-500'
  },
  {
    id: 's4',
    title: 'Animation Videos',
    description: 'Storytelling through dynamic 2D/3D visuals to explain your product or enhance your brand identity.',
    icon: Video,
    color: 'text-pink-500'
  },
  {
    id: 's5',
    title: 'Game Development',
    description: 'Immersive 2D/3D gaming experiences built with Unity and Unreal Engine for mobile and web.',
    icon: Gamepad2,
    color: 'text-orange-500'
  },
  {
    id: 's6',
    title: 'E-commerce',
    description: 'High-conversion online stores featuring secure payments and intuitive inventory management.',
    icon: ShoppingBag,
    color: 'text-emerald-400'
  }
];

// Empty portfolio for startup status
export const PORTFOLIO_ITEMS: PortfolioItem[] = [];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'LinkedIn', url: '#', icon: Linkedin },
  { platform: 'Twitter', url: '#', icon: Twitter },
  { platform: 'Instagram', url: '#', icon: Instagram },
];

export const COMPANY_INFO = {
  email: 'info@xoratec.com',
  phone: '+1-123-456-7890',
  address: '101 Innovation Blvd, Tech City, TC 90210'
};