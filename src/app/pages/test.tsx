import React from 'react';

const UIFoundationIcons = () => {
  const icons = [
    {
      name: 'Accordion',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect x="45" y="50" width="110" height="25" rx="5" fill="#3E5266" />
          <rect x="45" y="85" width="110" height="25" rx="5" fill="#B0C4D4" />
          <rect x="55" y="120" width="90" height="6" rx="3" fill="#B0C4D4" />
          <rect x="55" y="132" width="90" height="6" rx="3" fill="#B0C4D4" />
        </svg>
      ),
    },
    {
      name: 'Alert Modal',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect
            x="50"
            y="60"
            width="100"
            height="80"
            rx="8"
            fill="#B0C4D4"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <circle cx="100" cy="90" r="12" fill="#E85D5D" />
          <rect x="96" y="78" width="8" height="16" rx="1" fill="white" />
          <circle cx="100" cy="100" r="2" fill="white" />
        </svg>
      ),
    },
    {
      name: 'Badge',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect
            x="50"
            y="85"
            width="100"
            height="30"
            rx="15"
            fill="#E85D5D"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <circle
            cx="135"
            cy="70"
            r="15"
            fill="#4ECDC4"
            stroke="#3E5266"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    {
      name: 'Breadcrumb',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect x="45" y="90" width="25" height="20" rx="4" fill="#B0C4D4" />
          <path
            d="M75 95 L85 100 L75 105"
            stroke="#3E5266"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="90" y="90" width="25" height="20" rx="4" fill="#B0C4D4" />
          <path
            d="M120 95 L130 100 L120 105"
            stroke="#3E5266"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="135" y="90" width="25" height="20" rx="4" fill="#3E5266" />
        </svg>
      ),
    },
    {
      name: 'Button',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect
            x="55"
            y="75"
            width="90"
            height="35"
            rx="8"
            fill="#4ECDC4"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <rect
            x="55"
            y="120"
            width="90"
            height="35"
            rx="8"
            fill="#B0C4D4"
            stroke="#3E5266"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    {
      name: 'Card',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect
            x="50"
            y="55"
            width="100"
            height="90"
            rx="8"
            fill="#B0C4D4"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <rect x="60" y="65" width="35" height="35" rx="4" fill="#9AAFBF" />
          <rect x="100" y="70" width="40" height="6" rx="3" fill="#7B92A8" />
          <rect x="100" y="82" width="30" height="6" rx="3" fill="#7B92A8" />
          <rect x="60" y="110" width="80" height="5" rx="2.5" fill="#7B92A8" />
          <rect x="60" y="120" width="80" height="5" rx="2.5" fill="#7B92A8" />
          <rect x="60" y="130" width="60" height="5" rx="2.5" fill="#7B92A8" />
        </svg>
      ),
    },
    {
      name: 'Confirm Dialog',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect
            x="50"
            y="60"
            width="100"
            height="80"
            rx="8"
            fill="#B0C4D4"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <circle cx="100" cy="85" r="12" fill="#FFD166" />
          <rect x="96" y="73" width="8" height="16" rx="1" fill="#3E5266" />
          <circle cx="100" cy="95" r="2" fill="#3E5266" />
          <rect
            x="60"
            y="115"
            width="35"
            height="18"
            rx="4"
            fill="#8BC97C"
            stroke="#3E5266"
            strokeWidth="1.5"
          />
          <rect
            x="105"
            y="115"
            width="35"
            height="18"
            rx="4"
            fill="#E85D5D"
            stroke="#3E5266"
            strokeWidth="1.5"
          />
        </svg>
      ),
    },
    {
      name: 'Footer',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect x="40" y="125" width="120" height="35" rx="5" fill="#3E5266" />
          <rect x="50" y="135" width="25" height="5" rx="2.5" fill="#B0C4D4" />
          <rect x="50" y="145" width="20" height="5" rx="2.5" fill="#B0C4D4" />
          <rect x="85" y="135" width="25" height="5" rx="2.5" fill="#B0C4D4" />
          <rect x="85" y="145" width="20" height="5" rx="2.5" fill="#B0C4D4" />
          <rect x="120" y="135" width="25" height="5" rx="2.5" fill="#B0C4D4" />
          <rect x="120" y="145" width="20" height="5" rx="2.5" fill="#B0C4D4" />
        </svg>
      ),
    },
    {
      name: 'Header',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect x="40" y="45" width="120" height="30" rx="5" fill="#3E5266" />
          <rect x="50" y="55" width="25" height="10" rx="2" fill="#B0C4D4" />
          <rect x="135" y="55" width="15" height="10" rx="2" fill="#B0C4D4" />
        </svg>
      ),
    },
    {
      name: 'Icon',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <circle
            cx="70"
            cy="80"
            r="15"
            fill="#4ECDC4"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <rect
            x="100"
            y="65"
            width="30"
            height="30"
            rx="4"
            fill="#FFD166"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <path
            d="M70 115 L55 135 L70 150 L85 135 Z"
            fill="#E85D5D"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <path
            d="M115 115 L105 125 L115 135 L125 135 L135 125 L125 115 Z"
            fill="#8BC97C"
            stroke="#3E5266"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    {
      name: 'Modal',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect
            x="45"
            y="50"
            width="110"
            height="100"
            rx="8"
            fill="#B0C4D4"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <rect x="55" y="60" width="90" height="8" rx="4" fill="#3E5266" />
          <rect x="55" y="80" width="90" height="5" rx="2.5" fill="#9AAFBF" />
          <rect x="55" y="90" width="90" height="5" rx="2.5" fill="#9AAFBF" />
          <rect x="55" y="100" width="70" height="5" rx="2.5" fill="#9AAFBF" />
          <rect
            x="80"
            y="125"
            width="40"
            height="15"
            rx="4"
            fill="#4ECDC4"
            stroke="#3E5266"
            strokeWidth="1.5"
          />
        </svg>
      ),
    },
    {
      name: 'Tab',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect x="45" y="60" width="30" height="25" rx="4" fill="#3E5266" />
          <rect
            x="80"
            y="60"
            width="30"
            height="25"
            rx="4"
            fill="#B0C4D4"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <rect
            x="115"
            y="60"
            width="30"
            height="25"
            rx="4"
            fill="#B0C4D4"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <rect
            x="45"
            y="85"
            width="110"
            height="60"
            rx="4"
            fill="#B0C4D4"
            stroke="#3E5266"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    {
      name: 'Toaster',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <rect
            x="30"
            y="30"
            width="140"
            height="140"
            rx="15"
            fill="#7B92A8"
            stroke="#3E5266"
            strokeWidth="3"
          />
          <rect
            x="50"
            y="50"
            width="100"
            height="30"
            rx="6"
            fill="#8BC97C"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <circle cx="65" cy="65" r="8" fill="#4A7C59" />
          <path
            d="M62 65 L64 67 L68 61"
            stroke="white"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="50"
            y="90"
            width="100"
            height="30"
            rx="6"
            fill="#E85D5D"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <circle cx="65" cy="105" r="8" fill="#B63E3E" />
          <path
            d="M62 102 L68 108 M68 102 L62 108"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect
            x="50"
            y="130"
            width="100"
            height="30"
            rx="6"
            fill="#FFD166"
            stroke="#3E5266"
            strokeWidth="2"
          />
          <circle cx="65" cy="145" r="8" fill="#D4A636" />
          <rect x="62" y="137" width="6" height="12" rx="1" fill="white" />
          <circle cx="65" cy="152" r="1.5" fill="white" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            UI Foundation Icons
          </h1>
          <p className="text-gray-600">
            13 minimal flat-design components for your design system
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
          {icons.map((icon, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-full aspect-square bg-gray-200 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-4">
                {icon.svg}
              </div>
              <p className="mt-3 text-sm font-medium text-gray-700 text-center">
                {icon.name}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            Download Instructions
          </h2>
          <p className="text-gray-600 mb-4">
            To save individual icons, right-click on any icon and select "Save
            image as..." or take screenshots of each icon.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Design specifications:</strong> Each icon is 200×200px
              with consistent styling, using a muted blue-gray color palette
              (#7B92A8 background, #3E5266 borders) matching your reference
              images.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UIFoundationIcons;
