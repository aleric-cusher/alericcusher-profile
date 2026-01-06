'use client';

import { motion } from 'framer-motion';
import { profileData } from '@/data/profileData';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const skillCategories = [
    { title: 'AI / ML', skills: profileData.skills.aiml, icon: '🤖' },
    { title: 'Backend', skills: profileData.skills.backend, icon: '⚙️' },
    { title: 'Data', skills: profileData.skills.data, icon: '📊' },
    { title: 'Frontend', skills: profileData.skills.frontend, icon: '🎨' },
    { title: 'Practices', skills: profileData.skills.practices, icon: '✨' },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Me</h1>
          <p className="text-text-secondary text-lg max-w-3xl leading-relaxed">
            {profileData.summary}
          </p>
        </motion.div>

        {/* Skills Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8">
            Skills & Technologies
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-primary-card rounded-lg p-6 border border-primary-card hover:border-accent/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="text-xl font-semibold text-accent">{category.title}</h3>
                </div>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIdx) => (
                    <li
                      key={skillIdx}
                      className="text-text-secondary text-sm flex items-center gap-2"
                    >
                      <span className="text-accent">▹</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8">Education</h2>
          <div className="bg-primary-card rounded-lg p-6 border border-primary-card hover:border-accent/50 transition-colors">
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              {profileData.education.institution}
            </h3>
            <p className="text-accent font-medium mb-2">
              {profileData.education.degree} - {profileData.education.field}
            </p>
            <p className="text-text-secondary text-sm">{profileData.education.period}</p>
          </div>
        </motion.section>

        {/* Certifications Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8">Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profileData.certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-primary-card rounded-lg p-4 border border-primary-card hover:border-accent/50 transition-colors flex items-start gap-3"
              >
                <span className="text-accent text-xl">✓</span>
                <p className="text-text-secondary">{cert}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Interests Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-8">Beyond Code</h2>
          <div className="bg-primary-card rounded-lg p-6 border border-primary-card">
            <p className="text-text-secondary">
              When I&apos;m not building AI systems, you might find me playing{' '}
              <span className="text-accent font-medium">badminton</span>,{' '}
              <span className="text-accent font-medium">skateboarding</span>, or trying my hand at{' '}
              <span className="text-accent font-medium">slacklining</span>. Whether it&apos;s quick reflexes on the court,
              balance on a board, or focus on a webbing line, these activities keep me grounded
              and remind me that mastery comes through practice and persistence!
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
