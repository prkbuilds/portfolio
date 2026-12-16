'use client';

import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

const education = [
  {
    school: 'University at Buffalo, State University of New York',
    degree: 'M.S. in Computer Science and Engineering',
    dates: 'August 2024 – December 2025',
    location: 'Buffalo, NY',
  },
  {
    school: 'Vishwakarma Institute of Technology',
    degree: 'B.Tech. in Information Technology',
    dates: 'August 2018 – August 2022',
    location: 'Pune, India',
  },
];

export function Education() {
  return (
    <div
      id="education"
      className="snap-section container mx-auto min-h-screen place-content-center p-8 pb-20 gap-20 sm:p-20
      bg-repeat bg-contain bg-fixed"
    >
      <motion.h1
        className="text-5xl font-bold mb-9 pt-36"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ease: 'linear', duration: 1, x: 0 }}
      >
        Education
      </motion.h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {education.map((item) => (
          <Card
            key={item.school}
            className="bg-black/30 border-0 backdrop-blur-2xl drop-shadow-2xl"
          >
            <CardHeader>
              <CardTitle className="text-2xl font-semibold mb-2">
                {item.school}
              </CardTitle>
              <p className="text-base mb-1">{item.degree}</p>
              <p className="text-sm">
                {item.dates} | {item.location}
              </p>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
