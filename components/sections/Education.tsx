'use client';

import { motion } from 'framer-motion';

type EducationItem = {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  description: string;
  grade: string;
};

type AwardItem = {
  title: string;
  issuer: string;
  date: string;
  description: string;
};

const education: EducationItem[] = [
  {
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'Indian Institute of Information Technology Kottayam',
    location: 'Kottayam',
    duration: 'Nov 2022 – Present',
    description: '',
    grade: 'CGPA: 7.8'
  },
  {
    degree: 'MPC Intermediate',
    institution: 'Sri Chaitanya Junior College',
    location: 'Vijayawada, Andhra Pradesh',
    duration: 'Jul 2020 – Jul 2022',
    description: '',
    grade: 'Percentage: 96.5%'
  }
];

const awards: AwardItem[] = [
  {
    title: '50 Days Badge 2023',
    issuer: 'LeetCode',
    date: '2023',
    description: 'Ranked in the top 6.9% of users for consistent coding challenge completion.'
  },
  {
    title: '3 Star Coder',
    issuer: 'CodeChef',
    date: '2023',
    description: 'Achieved 3-star rating on CodeChef, demonstrating strong problem-solving skills in competitive programming.'
  },
  {
    title: '600+ Problems Solved',
    issuer: 'LeetCode & CodeChef',
    date: '2023',
    description: 'Solved over 600 problems across platforms, showcasing dedication to mastering Data Structures and Algorithms.'
  }
];

export default function Education() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Education Section */}
        <div id="education" className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Education
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </motion.div>

          <div className="space-y-8">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {item.institution}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    {item.location}
                  </p>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-2">
                    <h4 className="text-lg text-blue-600 dark:text-blue-400">
                      {item.degree}
                    </h4>
                    <span className="text-gray-600 dark:text-gray-300 font-medium">
                      {item.grade} {item.duration}
                    </span>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Awards Section */}
        <div id="awards">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Honors & Awards
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                  </div>
                  <h3 className="ml-4 text-lg font-semibold text-gray-900 dark:text-white">
                    {award.title}
                  </h3>
                </div>
                <p className="text-blue-600 dark:text-blue-400 text-sm mb-2">
                  {award.issuer} • {award.date}
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  {award.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
