'use client';

import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

type Project = {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
};

const projects: Project[] = [
  {
    title: 'Virtual Trade',
    description: 'A paper trading platform with 10 lakh virtual capital, enabling users to practice trading in a risk-free environment with real-time NIFTY 50 stock data. Integrated Real-Time Finance API to fetch stock data, P&L, and Cash Flow statements. Features user authentication, portfolio management, and watchlist.',
    tags: ['EJS', 'CSS', 'JavaScript', 'Express.js', 'MongoDB', 'REST API'],
    githubUrl: 'https://github.com/parasyam/Virtual_Trade',
    liveUrl: 'https://virtualtrade-a3d1.onrender.com/',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1682310075673-b408eb1ca6fd?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dHJhZGluZ3xlbnwwfHwwfHx8MA%3D%3D',
  },
  {
    title: 'InvestGrow',
    description: 'Financial platform with 6+ investment calculators (FD, Mutual Funds, SIP, SWP, PPF, NPS) and a currency converter supporting 160+ global currencies with real-time exchange rates. Features interactive charts for investment growth visualization.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/parasyam/InvestGrow',
    liveUrl: 'https://parasyam.github.io/InvestGrow/',
    imageUrl: 'https://img.freepik.com/premium-vector/graph-green-columns-arrow-growth-chart-sign-investment-concept-vector-illustration-stock-image_756957-560.jpg',
  },
  {
    title: 'Sudoku Solver & Verifier',
    description: 'Optimized Sudoku Solver using backtracking with bitmasking (O(9^k) complexity) and a Sudoku Verifier using hashing and bitsets for O(1) time validation. Includes file-based I/O for batch processing.',
    tags: ['C++', 'Data Structures', 'Algorithms', 'Backtracking', 'Bitmasking', 'Hashing'],
    githubUrl: 'https://github.com/parasyam/suduko_solver',
    imageUrl: 'https://www.wikihow.com/images/thumb/0/09/Solve-a-Sudoku-Step-2-Version-3.jpg/v4-460px-Solve-a-Sudoku-Step-2-Version-3.jpg',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            My Projects
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Here are some of the projects I've worked on. Each project was built to solve a specific problem or explore new technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-64 bg-gray-200 dark:bg-gray-700 flex items-center justify-center relative overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  {project.imageUrl ? (
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="min-w-full min-h-full object-cover"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center'
                      }}
                      onError={(e) => {
                        console.error(`Failed to load image: ${project.imageUrl}`);
                        const img = e.currentTarget as HTMLImageElement;
                        img.style.display = 'none';
                        const nextSibling = img.nextElementSibling as HTMLElement;
                        if (nextSibling) {
                          nextSibling.style.display = 'block';
                        }
                      }}
                    />
                  ) : null}
                  <span className="text-5xl text-gray-400" style={{ display: project.imageUrl ? 'none' : 'block' }}>
                    {project.title.charAt(0)}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <FiGithub className="mr-1" />
                    Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <FiExternalLink className="mr-1" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
