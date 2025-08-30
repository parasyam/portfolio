'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

export default function Contact() {
  const contactMethods = [
    {
      icon: <FaEnvelope className="w-6 h-6" />,
      title: 'Email',
      value: 'parasyamsundarchowdary@gmail.com',
      href: 'mailto:parasyamsundarchowdary@gmail.com',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: <FaPhone className="w-6 h-6" />,
      title: 'Phone',
      value: '+91 9490133610',
      href: 'tel:+919490133610',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <FaMapMarkerAlt className="w-6 h-6" />,
      title: 'Location',
      value: 'Kottayam, Kerala, India',
      href: 'https://www.google.com/maps/place/Kottayam',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <FaGithub className="w-6 h-6" />,
      title: 'GitHub',
      value: 'github.com/parasyam',
      href: 'https://github.com/parasyam',
      color: 'from-gray-700 to-gray-900',
    },
    {
      icon: <FaLinkedin className="w-6 h-6" />,
      title: 'LinkedIn',
      value: 'linkedin.com/in/syam-coder',
      href: 'https://www.linkedin.com/in/syam-coder/',
      color: 'from-blue-600 to-blue-800',
    },
    {
      icon: <SiLeetcode className="w-6 h-6" />,
      title: 'LeetCode',
      value: 'leetcode.com/u/syam_sundar_para',
      href: 'https://leetcode.com/u/syam_sundar_para/',
      color: 'from-amber-500 to-yellow-500',
    },
    {
      icon: <SiCodechef className="w-6 h-6" />,
      title: 'CodeChef',
      value: 'codechef.com/users/shyamsundar90',
      href: 'https://www.codechef.com/users/shyamsundar90',
      color: 'from-gray-600 to-gray-800',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 mb-4">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Feel free to reach out through any of these platforms!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`group bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-gradient-to-br ${method.color} text-white`}>
                {method.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                {method.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {method.value}
              </p>
              <div className="mt-4 inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:underline">
                Reach out
                <svg className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
