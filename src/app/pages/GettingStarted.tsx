import React, { useEffect } from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { gettingStartedData } from '../data/gettingStartedData.data';
import { useLocation } from 'react-router-dom';

function GettingStarted() {
  const location = useLocation();

  const breadCrumbItems: Array<BreadcrumbItem> = [
    {
      href: '/',
      icon: 'home',
      iconSize: 18,
      title: 'Home',
    },
    {
      active: true,
      iconSize: 18,
      title: 'Get Started',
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
        <h3 className="hfn-h3">Get Started</h3>
      </div>

      <div className="space-y-6">
        {gettingStartedData.map((section) => (
          <div
            key={section.id}
            id={section.id}
            className="scroll-mt-24 transition-all duration-300 "
          >
            <div className="mb-14">
              {/* Content Section */}
              <div className="">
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
