import Link from 'next/link';
import { HiMail } from 'react-icons/hi';
import { FaLinkedin } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <HiMail />,
      link: `mailto:${profileData.contact.email}`,
      label: 'Email',
    },
    {
      icon: <FaLinkedin />,
      link: profileData.contact.linkedin,
      label: 'LinkedIn',
    },
  ];

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/experience', label: 'Experience' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-primary-card border-t border-primary-bg">
      <div className="container-custom py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Link href="/" className="text-xl font-bold text-gradient hover:opacity-80 transition-opacity">
              AC
            </Link>
            <p className="text-text-secondary text-sm mt-2">
              {profileData.title}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="text-text-secondary hover:text-accent transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.link}
                target={social.link.startsWith('http') ? '_blank' : undefined}
                rel={social.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="text-text-secondary hover:text-accent transition-colors text-xl"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-primary-bg text-center">
          <p className="text-text-secondary text-sm">
            © {currentYear} {profileData.name}. Built with Next.js, Tailwind CSS, and Cloudflare Pages.
          </p>
        </div>
      </div>
    </footer>
  );
}
