import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { gettingStartedData } from '../data/gettingStartedData.data';

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location]);

  return (
    <>
      <div className="relative flex items-center justify-center min-h-[80vh] overflow-hidden">
        {/* Floating UI Elements */}

        {/* Top Left Card - Login Form */}
        <div className="absolute top-10 left-10 md:left-20 w-40 md:w-52 h-24 md:h-32 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl shadow-lg transform -rotate-6 animate-float opacity-40 hidden sm:block">
          <div className="p-4 space-y-2">
            <div className="w-16 h-2 bg-purple-400 rounded"></div>
            <div className="w-12 h-2 bg-purple-300 rounded"></div>
            <div className="flex gap-2 mt-3">
              <div className="w-8 h-6 bg-purple-500 rounded"></div>
            </div>
          </div>
        </div>

        {/* Top Center Card - Credit Card */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-48 md:w-64 h-32 md:h-40 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl shadow-lg transform rotate-3 animate-float-delayed opacity-40 hidden md:block">
          <div className="p-4">
            <div className="w-12 h-2 bg-orange-400 rounded mb-6"></div>
            <div className="w-20 h-2 bg-orange-300 rounded"></div>
          </div>
        </div>

        {/* Top Right Card - Search Form */}
        <div className="absolute top-10 right-10 md:right-20 w-40 md:w-52 h-24 md:h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl shadow-lg transform rotate-6 animate-float opacity-40 hidden sm:block">
          <div className="p-4 space-y-2">
            <div className="w-full h-6 bg-blue-300 rounded-full"></div>
            <div className="w-12 h-6 bg-blue-500 rounded"></div>
          </div>
        </div>

        {/* Bottom Left Card - Form with Play Button */}
        <div className="absolute bottom-10 left-10 md:left-32 w-36 md:w-48 h-28 md:h-36 bg-gradient-to-br from-purple-200 to-orange-100 rounded-xl shadow-lg transform rotate-3 animate-float-slow opacity-40 hidden md:block">
          <div className="p-4 flex items-center justify-center h-full">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
              <div className="w-0 h-0 border-l-8 border-l-white border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1"></div>
            </div>
          </div>
        </div>

        {/* Bottom Center Card - Analytics */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 translate-x-20 w-40 md:w-56 h-32 md:h-40 bg-gradient-to-br from-green-100 to-purple-100 rounded-xl shadow-lg transform -rotate-6 animate-float-delayed opacity-40 hidden sm:block">
          <div className="p-4">
            <div className="w-16 h-2 bg-purple-400 rounded mb-3"></div>
            <div className="flex gap-1 items-end justify-center h-16">
              <div className="w-3 h-8 bg-blue-400 rounded-t"></div>
              <div className="w-3 h-12 bg-purple-400 rounded-t"></div>
              <div className="w-3 h-6 bg-orange-400 rounded-t"></div>
              <div className="w-3 h-10 bg-green-400 rounded-t"></div>
            </div>
          </div>
        </div>

        {/* Bottom Right Card - Button */}
        <div className="absolute bottom-10 right-10 md:right-32 w-36 md:w-48 h-24 md:h-32 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl shadow-lg transform -rotate-3 animate-float opacity-40 hidden md:block">
          <div className="p-4 space-y-3">
            <div className="w-20 h-2 bg-orange-400 rounded"></div>
            <div className="w-16 h-6 bg-orange-500 rounded-full"></div>
          </div>
        </div>

        {/* Center Content */}
        <div className="z-10 text-center px-6">
          <h1 className="font-black text-5xl md:text-6xl lg:text-7xl text-purple-600 mb-4">
            HFN UI Core
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-600 font-medium">
            Build Faster. Build Better.
          </p>
        </div>

        <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(-6deg); }
          50% { transform: translateY(-20px) rotate(-6deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(3deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(6deg); }
          50% { transform: translateY(-10px) rotate(6deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
      `}</style>
      </div>

      {/* Getting Started Cards Section */}
      <div className="mt-16 mb-8 px-6">
        <h3 className="hfn-h3">Getting Started</h3>
        <p className="hfn-display-3-sm border-b py-4 mb-8">
          Start designing and developing beautiful interfaces with Heartfulness
          Design System foundations, components, and standards.
        </p>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto px-6 mb-16">
        {gettingStartedData.map((section) => (
          <div
            key={section.id}
            id={section.id}
            className="scroll-mt-24 rounded-xl overflow-hidden transition-all duration-300 bg-purple-50 dark:bg-purple-900/10 shadow-lg"
          >
            <div className="flex flex-col sm:flex-row items-stretch">
              {/* Image Section */}
              <div className="w-full sm:w-44 md:w-48 flex-shrink-0">
                <img
                  src={section.imageSrc}
                  alt={section.imageAlt}
                  className="w-full h-56 sm:h-full object-cover"
                />
              </div>

              {/* Content Section */}
              <div className="p-5 sm:p-6 md:p-8 flex-1 flex flex-col justify-center">
                <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-gray-900 dark:text-gray-100">
                  {section.title}
                </h2>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  {section.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Home;
