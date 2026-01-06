'use client';

import { motion } from 'framer-motion';
import { HiMail, HiExternalLink } from 'react-icons/hi';
import { FaLinkedin } from 'react-icons/fa';
import { profileData } from '@/data/profileData';

export default function Contact() {
  const contactMethods = [
    {
      icon: <HiMail className="text-3xl" />,
      title: 'Email',
      value: profileData.contact.email,
      link: `mailto:${profileData.contact.email}`,
      description: 'Send me an email anytime',
    },
    {
      icon: <FaLinkedin className="text-3xl" />,
      title: 'LinkedIn',
      value: 'Connect on LinkedIn',
      link: profileData.contact.linkedin,
      description: 'Let\'s connect professionally',
    },
  ];

  return (
    <div className="min-h-screen py-20 flex items-center">
      <div className="container-custom w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            I&apos;m always interested in hearing about new opportunities, collaborations, or
            just chatting about AI, software engineering, and technology.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {contactMethods.map((method, idx) => (
            <motion.a
              key={idx}
              href={method.link}
              target={method.link.startsWith('http') ? '_blank' : undefined}
              rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              className="group bg-primary-card rounded-lg p-8 border border-primary-card hover:border-accent transition-all hover:scale-105"
            >
              <div className="flex items-start gap-4">
                <div className="text-accent group-hover:scale-110 transition-transform">
                  {method.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-text-primary mb-2 flex items-center gap-2">
                    {method.title}
                    <HiExternalLink className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-accent font-medium mb-2">{method.value}</p>
                  <p className="text-text-secondary text-sm">{method.description}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-text-secondary">
            Based in <span className="text-accent font-medium">{profileData.location}</span>
          </p>
          <p className="text-text-secondary text-sm mt-4">
            Open to remote opportunities and collaborations
          </p>
        </motion.div>
      </div>
    </div>
  );
}
