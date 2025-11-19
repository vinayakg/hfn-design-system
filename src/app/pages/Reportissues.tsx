import React from 'react';
import { Breadcrumb } from '@/components/core/breadcrumb';

function ReportIssues() {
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
      title: 'Report Issues',
    },
  ];
  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Report Issues</h3>
        <p className="hfn-display-3-sm border-b py-4 mb-12">
          Basic building blocks of the interface, such as buttons, inputs, and
          icons, used to construct UI components.
        </p>
      </div>
    </>
  );
}

export default ReportIssues;
