import React, { useEffect } from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { useLocation, Link } from 'react-router-dom';
import { HFNIcon } from '@/components/core/icon';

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
        <h3 className="hfn-h3" id="developers">
          Get Started
        </h3>
        <p className="hfn-text-normal hfn-display-3-sm border-b py-4 mb-12">
          General information for developers about HFN design system.
        </p>
      </div>

      <div className="space-y-6 hfn-text-normal">
        <div className="scroll-mt-24 transition-all duration-300">
          <div className="mb-14">
            {/* Content Section */}
            <div className="">
              <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">
                For Developers
              </h2>
              <p className="hfn-text-normal text-sm sm:text-base leading-relaxed">
                Build faster with a consistent, scalable, and fully-typed
                component library. HFN design system provides production-ready
                React components that work seamlessly with all React frameworks,
                and all modern build setups.
              </p>
              <p className="hfn-text-normal text-sm sm:text-base leading-relaxed hfn-my-6">
                <b>HFN design system</b> is the core system that powers all
                heartfulness web user interfaces. Its developed with ReactJs
                (Typescript), ShadCN, Radix UI and Tailwind CSS. It's
                compatiable with all reactJS and NextJS project developments.
              </p>
              <p>What we get?</p>
              <ul className="hfn-my-6 hfn-text-normal">
                <li className="hfn-mb-3">
                  <b>Reusable React Components</b> — UI components built with
                  performance, and best practices.
                </li>
                <li className="hfn-mb-3">
                  <b>Global Styling</b> — Lightweight CSS framework with global
                  HFN style guidlines. A single CSS foundation (hfncore.css)
                </li>
                <li className="hfn-mb-3">
                  <b>Token driven theme</b> — A stable set of hfn- prefixed
                  layout and utility classes (Colors, spacing, and typography).
                </li>
                <li className="hfn-mb-3">
                  <b>Clear Documentation</b> — Code samples, usage guidelines,
                  and real-world implementation tips.
                </li>
                <li className="hfn-mb-3">
                  <b>TypeScript Support</b> — Fully typed APIs for better DX,
                  autocompletion, and error safety.
                </li>
              </ul>
              <p id="designers">
                Development team can spends less time in reinventing UI
                components and more time building features. All applications
                stays consistent, maintainable, and future-proof.
              </p>
            </div>
            <p className="hfn-text-normal text-sm sm:text-base leading-relaxed hfn-my-6">
              <b>Do's and Dont's:</b>
            </p>
            <ul className="hfn-my-6 hfn-text-normal">
              <li className="hfn-mb-3">
                - Tailwind is an internal implementation detail of the HFN
                Design System. Its not a dependency for consumers.
              </li>
              <li className="hfn-mb-3">- Do not install tailwindcss</li>
              <li className="hfn-mb-3">
                - Do not add any @tailwind base/components/utilities
              </li>
              <li className="hfn-mb-3">
                - Do not import Tailwind into global.css
              </li>
              <li className="hfn-mb-3">- Do not add your own CSS reset</li>
              <li className="hfn-mb-3">
                - All base styles are already included
              </li>
              <li className="hfn-mb-3">- Do not override hfncore.css</li>
              <li className="hfn-mb-3">
                - Avoid building layouts entirely with raw utility classes.
              </li>
              <li className="hfn-mb-3">
                - Always use hfn-prefixed layout classes
              </li>
              <li className="hfn-mb-3">- Always use CSS variables</li>
              <li className="hfn-mb-3">
                - Identify the missing pattern and propose it as a design-system
                extension.
              </li>
            </ul>
            <p>
              <b>Note:</b> Arbitrary Tailwind classes (Eg: h-[40px],
              text-[#ccc]) will not work in HFN uiCore is a compiled design
              system, not a JIT framework. Allowing arbitrary classes would lead
              to unpredictable styles and potential conflicts. Instead, we
              provide a curated set of utility classes that align with HFN
              design principles, ensuring consistency and maintainability across
              all applications using the design system.
            </p>
            <p className="hfn-pt-5">
              Get start with the{' '}
              <Link to="/installation" className="custom">
                Installation <HFNIcon color="#0058c2" name="link" size={14} />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default GettingStarted;
