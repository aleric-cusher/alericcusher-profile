'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { HiArrowRight, HiMail, HiChevronDown } from 'react-icons/hi';
import { profileData } from '@/data/profileData';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-accent/10 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-accent-bright/10 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container-custom text-center relative z-10"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          {profileData.name}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl lg:text-3xl text-gradient mb-4"
        >
          {profileData.tagline}
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-text-secondary text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {profileData.summary}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/experience"
            className="group flex items-center gap-2 px-8 py-3 bg-accent hover:bg-accent-bright text-primary-bg font-medium rounded-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-accent/50"
          >
            View My Work
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-8 py-3 border border-accent hover:bg-accent/10 text-accent font-medium rounded-lg transition-all hover:scale-105"
          >
            <HiMail />
            Get in Touch
          </Link>
        </motion.div>

        {/* Location badge */}
        <motion.div variants={itemVariants} className="mt-8">
          <span className="text-text-secondary text-sm">
            📍 {profileData.location}
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-text-secondary"
        >
          <HiChevronDown size={24} />
        </motion.div>
      </motion.div>
    </div>
  );
}
