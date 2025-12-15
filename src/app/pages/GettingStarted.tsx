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
          General information for developers, designers & content creators about
          HFN design system.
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
                heartfulness web user interfaces. Its implemented with React &
                Typescript, And compatiable with ReactJS and NextJS projects.
              </p>
              <ul className="hfn-my-6 hfn-text-normal">
                <li className="hfn-mb-3">
                  <b>Reusable React Components</b> — UI components built with
                  performance, and best practices.
                </li>
                <li className="hfn-mb-3">
                  <b>Global Styling</b> — Lightweight CSS framework with global
                  style guidlines.
                </li>
                <li className="hfn-mb-3">
                  <b>Customizable Themes</b> — Tokens, colors, spacing, and
                  typography for theming.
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
                Development team spends less time in reinventing UI components
                and more time building features. All applications stays
                consistent, maintainable, and future-proof. Get start with the{' '}
                <Link to="/installation" className="custom">
                  Installation <HFNIcon color="#0058c2" name="link" size={14} />
                </Link>
              </p>
            </div>
          </div>

          <div className="mb-14">
            {/* Content Section */}
            <div className="">
              <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">
                For Designers
              </h2>
              <p className="text-sm sm:text-base leading-relaxed">
                Create interfaces that look great and stay consistent across all
                platforms. Our design system includes clear visual guidelines,
                reusable patterns, and component specs built for collaborative
                workflows.
              </p>
              <ul className="hfn-my-6">
                <li className="hfn-mb-3">
                  <b>Figma UI Kit</b> — Pixel-perfect components matching the
                  React implementation
                </li>
                <li className="hfn-mb-3">
                  <b>Design Tokens</b> — Shared values for colors, spacing,
                  typography, radii, and shadows.
                </li>
                <li className="hfn-mb-3">
                  <b>Interaction States</b> — Hover, focus, press, and disabled
                  states defined for every component.
                </li>
                <li className="hfn-mb-3">
                  <b>Documentation for Patterns</b> — Navigation, forms,
                  dialogs, alerts, layout grids, and more.
                </li>
              </ul>
              <p>
                Create consistent designs without starting from scratch.
                Everything you design aligns perfectly with the code developers
                implement.
              </p>
              <p className="hfn-mt-2">
                Check{' '}
                <a
                  href="https://www.figma.com/design/4Sqpr8flwzWW8pSUsw72S9/HFN-Design-System?node-id=91-13805&t=5kMVOEn0KTk34pUo-0"
                  target="_blank"
                  className="custom"
                >
                  Figma for HFN design system{' '}
                  <HFNIcon color="#0058c2" name="external-link" size={14} />
                </a>
              </p>
            </div>
          </div>

          <div className="mb-14" id="content-writer">
            {/* Content Section */}
            <div className="">
              <h2 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">
                For Content Creators
              </h2>
              <p className="text-sm sm:text-base leading-relaxed">
                Craft clear, on-brand, and accessible content using standardized
                language and tone guidelines.
              </p>
              <ul className="hfn-my-6">
                <li className="hfn-mb-3">
                  <b>Content Patterns</b> — Templates for error messages, form
                  labels, buttons, empty states, and success screens.
                </li>
                <li className="hfn-mb-3">
                  <b>Documentation Style Guide</b> — Standards for headings,
                  descriptions references, and examples.
                </li>
              </ul>
              <p>
                Ensure every piece of text—whether UI microcopy or long-form
                documentation—feels consistent, thoughtful, and aligned with the
                brand.
              </p>
              <p className="hfn-mt-2">
                Check{' '}
                <a
                  href="https://www.figma.com/design/4Sqpr8flwzWW8pSUsw72S9/HFN-Design-System?node-id=91-13805&t=5kMVOEn0KTk34pUo-0"
                  target="_blank"
                  className="custom"
                >
                  Figma for content placements{' '}
                  <HFNIcon color="#0058c2" name="external-link" size={14} />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default GettingStarted;
