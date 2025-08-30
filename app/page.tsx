'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

// Import all sections with SSR disabled for better performance
const Hero = dynamic(() => import('@/components/sections/Hero'), { 
  ssr: false,
  loading: () => <div className="min-h-screen bg-gray-50 dark:bg-gray-900"></div> 
});

const About = dynamic(() => import('@/components/sections/About'), { 
  ssr: false,
  loading: () => <div className="py-20 bg-gray-50 dark:bg-gray-800"></div>
});

const Projects = dynamic(() => import('@/components/sections/Projects'), { 
  ssr: false,
  loading: () => <div className="py-20 bg-white dark:bg-gray-900"></div>
});

const Education = dynamic(() => import('@/components/sections/Education'), { 
  ssr: false,
  loading: () => <div className="py-20 bg-gray-50 dark:bg-gray-800"></div>
});

const Contact = dynamic(() => import('@/components/sections/Contact'), { 
  ssr: false,
  loading: () => <div className="py-20 bg-white dark:bg-gray-900"></div>
});

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
