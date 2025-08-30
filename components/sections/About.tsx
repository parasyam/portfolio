'use client';

import { motion } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaTools, FaChevronRight } from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <FaCode className="w-5 h-5" />,
    skills: [
      { name: 'C/C++', color: 'bg-blue-800' },
      { name: 'Java', color: 'bg-orange-600' },
      { name: 'Python', color: 'bg-blue-500' },
      { name: 'JavaScript', color: 'bg-yellow-400' },
      { name: 'HTML', color: 'bg-orange-500' },
      { name: 'SQL', color: 'bg-blue-600' },
    ],
  },
  {
    title: 'Libraries/Frameworks',
    icon: <FaServer className="w-5 h-5" />,
    skills: [
      { name: 'Node.js', color: 'bg-green-600' },
      { name: 'Express.js', color: 'bg-gray-800' },
      { name: 'Django', color: 'bg-green-800' },
      { name: 'REST APIs', color: 'bg-red-500' },
    ],
  },
  {
    title: 'Databases',
    icon: <FaDatabase className="w-5 h-5" />,
    skills: [
      { name: 'PostgreSQL', color: 'bg-blue-700' },
      { name: 'MongoDB', color: 'bg-green-700' },
    ],
  },
  {
    title: 'Tools/Platforms',
    icon: <FaTools className="w-5 h-5" />,
    skills: [
      { name: 'GitHub', color: 'bg-gray-900' },
      { name: 'AWS EC2', color: 'bg-yellow-600' },
      { name: 'Render', color: 'bg-blue-400' },
      { name: 'VS Code', color: 'bg-blue-600' },
    ],
  },
  {
    title: 'Coursework',
    icon: <FaServer className="w-5 h-5" />,
    skills: [
      { name: 'Data Structures', color: 'bg-purple-600' },
      { name: 'OOP', color: 'bg-pink-600' },
      { name: 'Computer Networks', color: 'bg-blue-500' },
      { name: 'DBMS', color: 'bg-green-600' },
    ],
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Computer Science Undergraduate with strong skills in Data Structures, Algorithms, and System Design (600+ LeetCode problems, 3 star in CodeChef). Proficient in Django, Node.js, and databases (PostgreSQL, MongoDB). Experienced in developing scalable backend systems, optimizing performance, and deploying. Quick to learn new technologies, with a strong focus on problem-solving and delivering reliable solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              My Skills
            </h3>
            
            <div className="space-y-8">
              {skillCategories.map((category, categoryIndex) => (
                <div key={categoryIndex} className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                      {category.icon}
                    </div>
                    <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                      {category.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skillIndex}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${skill.color} text-white shadow-sm`}
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-12"
          >
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Education
                </h3>
              </div>
              
              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-blue-200 dark:border-blue-900">
                  <div className="absolute left-0 top-0 w-4 h-4 bg-blue-600 rounded-full -ml-2.5 mt-1.5"></div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                      Indian Institute of Information Technology Kottayam
                    </h4>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">Nov 2022 – Present</p>
                    <p className="text-gray-700 dark:text-gray-300">
                      Bachelor of Technology in Computer Science
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      CGPA: 7.8/10
                    </p>
                  </div>
                </div>
                
                <div className="relative pl-8 border-l-2 border-blue-200 dark:border-blue-900">
                  <div className="absolute left-0 top-0 w-4 h-4 bg-blue-600 rounded-full -ml-2.5 mt-1.5"></div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                      Sri Chaitanya Junior College
                    </h4>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">Jul 2020 – Jul 2022</p>
                    <p className="text-gray-700 dark:text-gray-300">
                      MPC Intermediate
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Percentage: 96.5%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg text-purple-600 dark:text-purple-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  Coding Profiles
                </h3>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                <a
                  href="https://leetcode.com/u/syam_sundar_para/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/30 dark:to-yellow-800/20 rounded-xl hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-yellow-500 p-2 rounded-lg">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.674 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.84-2.71c-.81-.81-1.845-1.406-3.036-1.786-1.19-.38-2.455-.52-3.798-.42-1.34.1-2.69.43-4.06 1.03-1.37.6-2.61 1.44-3.73 2.56-1.12 1.12-1.96 2.36-2.56 3.73-.6 1.37-.93 2.72-1.03 4.06-.1 1.34.04 2.6.42 3.79.38 1.19.97 2.23 1.78 3.04.81.81 1.84 1.4 3.03 1.78 1.19.38 2.45.52 3.8.42 1.34-.1 2.69-.43 4.06-1.03 1.37-.6 2.61-1.44 3.73-2.56l2.84-2.71c.514-.515.496-1.366-.039-1.901-.535-.535-1.386-.553-1.9-.038z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">LeetCode</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Solved 500+ Problems</p>
                    </div>
                  </div>
                  <FaChevronRight className="text-gray-400 group-hover:text-yellow-500 transition-colors" />
                </a>
                
                <a
                  href="https://www.codechef.com/users/shyamsundar90"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800/30 dark:to-gray-700/20 rounded-xl hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-gray-800 p-2 rounded-lg">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M10.5 3.5v17c0 .83-.67 1.5-1.5 1.5H3.5c-.83 0-1.5-.67-1.5-1.5v-17c0-.83.67-1.5 1.5-1.5h5.5c.83 0 1.5.67 1.5 1.5zM22 3.5v17c0 .83-.67 1.5-1.5 1.5h-5.5c-.83 0-1.5-.67-1.5-1.5v-17c0-.83.67-1.5 1.5-1.5h5.5c.83 0 1.5.67 1.5 1.5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">CodeChef</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">3★ Coder</p>
                    </div>
                  </div>
                  <FaChevronRight className="text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
                </a>
                
                <a
                  href="https://github.com/parasyam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 bg-gradient-to-r from-gray-900 to-black dark:from-gray-900/90 dark:to-gray-800/90 rounded-xl hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-gray-900 p-2 rounded-lg">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-white">GitHub</p>
                      <p className="text-sm text-gray-300">@parasyam</p>
                    </div>
                  </div>
                  <FaChevronRight className="text-gray-500 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
