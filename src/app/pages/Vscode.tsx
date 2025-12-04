import React from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';

function Inspiration() {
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
      title: 'Vscode Extension',
    },
  ];
  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8">
        <h3 className="hfn-h3">Vscode Extension</h3>
        <p className="hfn-text-normal hfn-display-3-sm border-b py-4 mb-12">
          Basic building blocks of the interface, such as buttons, inputs, and
          icons, used to construct UI components.
        </p>
      </div>
    </>
  );
}

export default Inspiration;
