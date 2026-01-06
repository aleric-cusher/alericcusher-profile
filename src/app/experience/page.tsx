'use client';

import { motion } from 'framer-motion';
import { HiBriefcase, HiLocationMarker } from 'react-icons/hi';
import { profileData } from '@/data/profileData';

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Experience</h1>
          <p className="text-text-secondary text-lg max-w-3xl">
            My professional journey building production AI systems and data platforms.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-primary-card" />

          {profileData.experience.map((job, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-primary-bg z-10" />

              {/* Content */}
              <div className="ml-8 md:ml-20">
                <div className="bg-primary-card rounded-lg p-6 md:p-8 border border-primary-card hover:border-accent/50 transition-colors">
                  {/* Job Header */}
                  <div className="mb-4">
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                      <h2 className="text-2xl font-bold text-text-primary">{job.role}</h2>
                      <span className="text-accent font-medium">{job.duration}</span>
                    </div>
                    <div className="flex items-center gap-4 text-text-secondary flex-wrap">
                      <div className="flex items-center gap-2">
                        <HiBriefcase className="text-accent" />
                        <span className="font-medium">{job.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <HiLocationMarker className="text-accent" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                    <p className="text-text-secondary text-sm mt-2">{job.period}</p>
                  </div>

                  {/* Projects */}
                  {job.projects.map((project, projectIdx) => (
                    <div key={projectIdx} className="mb-6 last:mb-0">
                      {project.client && (
                        <h3 className="text-lg font-semibold text-accent mb-3">
                          {project.client}
                        </h3>
                      )}

                      {/* Achievements */}
                      <ul className="space-y-3 mb-4">
                        {project.achievements.map((achievement, achIdx) => (
                          <li
                            key={achIdx}
                            className="text-text-secondary flex items-start gap-3"
                          >
                            <span className="text-accent flex-shrink-0">▹</span>
                            <span className="leading-relaxed">{achievement}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tagIdx) => (
                          <span
                            key={tagIdx}
                            className="px-3 py-1 bg-primary-bg text-accent text-xs font-medium rounded-full border border-accent/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
