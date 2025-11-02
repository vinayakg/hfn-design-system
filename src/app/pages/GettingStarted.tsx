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
    <div className="hfn-container-lg hfn-my-6">
      <Breadcrumb className="hfn-my-6" items={breadCrumbItems} />
      <div className="hfn-my-4">
        <h3 className="hfn-h3">Getting Started</h3>
        <p className="hfn-display-3-sm border-b py-4 hfn-mb-16">
          Start designing and developing beautiful interfaces with Heartfulness
          Design System foundations, components, and standards.
        </p>
      </div>

      <div className="space-y-4 max-w-5xl">
        {gettingStartedData.map((section, index) => (
          <div
            key={section.id}
            id={section.id}
            className="scroll-mt-24 rounded-lg overflow-hidden transition-all duration-300 hover:bg-purple-50 dark:hover:bg-purple-900/10 hover:shadow-lg cursor-pointer"
          >
            <div
              className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center`}
            >
              {/* Image Section */}
              <div className="w-full md:w-2/5 p-4">
                <img
                  src={section.imageSrc}
                  alt={section.imageAlt}
                  className="w-full h-32 md:h-40 rounded-lg object-cover"
                />
              </div>

              {/* Content Section */}
              <div className="w-full md:w-3/5 p-4 md:p-6">
                <h2 className="text-xl md:text-2xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                  {section.title}
                </h2>
                <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  {section.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GettingStarted;
