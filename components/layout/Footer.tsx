import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold">Para Syam Sundar Chowdary</h2>
            <p className="text-gray-400 mt-2">Computer Science Undergraduate | Backend Developer</p>
          </div>
          
          <div className="flex space-x-6">
            <a
              href="https://github.com/parasyam"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/syam-coder/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="https://leetcode.com/u/syam_sundar_para/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="LeetCode"
            >
              <SiLeetcode size={24} />
            </a>
            <a
              href="https://www.codechef.com/users/shyamsundar90"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="CodeChef"
            >
              <SiCodechef size={24} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>© {currentYear} Para Syam Sundar Chowdary. All rights reserved.</p>
          <p className="mt-2">Built with Next.js, Tailwind CSS, and ❤️</p>
        </div>
      </div>
    </footer>
  );
}
