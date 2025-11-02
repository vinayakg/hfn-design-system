import React, { useEffect } from 'react';
import { Breadcrumb } from '@/components/core/breadcrumb';
import { gettingStartedData } from '../data/gettingStartedData.data';
import { useLocation } from 'react-router-dom';

function GettingStarted() {
  const location = useLocation();

  const breadCrumbItems = [
    {
      href: '/',
      icon: 'home',
      iconSize: 18,
      title: 'Home',
    },
    {
      active: true,
      icon: '',
      iconSize: 18,
      title: 'Getting Started',
    },
  ];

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
      <Breadcrumb className="mb-6" items={breadCrumbItems} />

      <div className="mb-8">
        <h3 className="hfn-h3">Getting Started</h3>
        <p className="hfn-display-3-sm border-b py-4 mb-8">
          Start designing and developing beautiful interfaces with Heartfulness
          Design System foundations, components, and standards.
        </p>
      </div>

      <div className="space-y-6 max-w-4xl">
        {gettingStartedData.map((section) => (
          <div
            key={section.id}
            id={section.id}
            className="scroll-mt-24 rounded-xl overflow-hidden transition-all duration-300 hover:bg-purple-50 dark:hover:bg-purple-900/10 hover:shadow-lg bg-white dark:bg-gray-800"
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

export default GettingStarted;
