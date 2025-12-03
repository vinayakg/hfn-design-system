import React from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { HFNFAQ } from '@/index';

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
      content: 'You can return within 30 days.',
      header: 'What is your return policy?',
      id: 'q1',
    },
    {
      content: 'Yes, we ship to most countries.',
      header: 'Do you ship internationally?',
      id: 'q2',
    },
    {
      content: 'Delivery takes 3–5 business days.',
      header: 'How long does delivery take?',
      id: 'q3',
    },
  ];

  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3 hfn-mb-3">Help</h3>

        <HFNFAQ defaultValue={['q1']} items={accordionData} />
      </div>
    </>
  );
}

export default Help;
