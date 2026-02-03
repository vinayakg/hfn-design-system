import React from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { HFNFAQ } from '@/index';
import { HFNIcon } from '@/components/core/icon';

function Help() {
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
      title: 'Help',
    },
  ];
  const accordionData = [
    {
      content:
        'HFN design system is a ReactJs based component library with reusable components, blocks and elements. All the components are developed with HFN design guidelines.',
      header: 'What is HFN design system?',
      id: 'q1',
    },
    {
      content:
        'Yes, HFN design system supports all reactjs frameworks like NextJs, Astro etc.',
      header: 'Does it supports all react frameworks?',
      id: 'q2',
    },
    {
      content:
        "No. Tailwind is internal to the design system. You don't need to use Tailwind in your application while using HFN design system.",
      header: 'Can I use Tailwind in my application?',
      id: 'q22',
    },
    {
      content:
        'Yes, but avoid to maintain consistency with HFN design guidelines.',
      header: 'Can I add my own global CSS?',
      id: 'q23',
    },
    {
      content:
        'Blocks are a combination of multiple components put together to form a specific section of a web page, like a header, footer, or a card section.',
      header: 'What is blocks?',
      id: 'q3',
    },
    {
      content:
        'Dynamic forms are block components that allow you to create and manage forms with fields that can be added, removed, or modified at runtime based on a JSON structure.',
      header: 'What is Dynamic form?',
      id: 'q4',
    },
    {
      content:
        'Arbitrary Tailwind classes (Eg: h-[40px], text-[#ccc]) will not work in HFN uiCore is a compiled design system, not a JIT framework. Allowing arbitrary classes would lead to unpredictable styles and potential conflicts. Instead, we provide a curated set of utility classes that align with HFN design principles, ensuring consistency and maintainability across all applications using the design system.',
      header: 'Why can’t I use arbitrary Tailwind classes?',
      id: 'q5',
    },
  ];

  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="">
        <h3 className="hfn-h3 hfn-mb-3">Help</h3>
      </div>
      <div className="hfn-text-normal">
        <p className="hfn-display-3-sm py-2 mb-6">
          Frequently asked questions and contact details for reporting any
          issues or enhancements.
        </p>
        <HFNFAQ defaultValue={['q1']} items={accordionData} />

        <p className="hfn-display-3-sm py-4 mb-6 hfn-my-6">
          <span className="block hfn-mb-3">Support:</span>
          For any further assistance or to report any issues, please raise an IT
          support ticket at{' '}
          <a className="custom" href="mailto:it.help@heartfulness.org ">
            it.help@heartfulness.org{' '}
            <HFNIcon color="#0058c2" name="external-link" size={14} />
          </a>{' '}
          with subject line "HFN Design System - Support Request".
        </p>
      </div>
    </>
  );
}

export default Help;
