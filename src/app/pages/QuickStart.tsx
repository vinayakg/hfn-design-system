import React from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import CodeSnippet from '../components/CodeSnippet';

function QuickStart() {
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
      title: 'Quick Start',
    },
  ];

  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="">
        <h3 className="hfn-h3">QuickStart</h3>
        <p className="hfn-text-normal hfn-display-3-sm border-b py-4 mb-6">
          Build, scale, and ship UI faster
        </p>
      </div>
      <div className="hfn-text-normal">
        <section>
          <b>Design System Boilerplate</b>
          <p className="hfn-mt-4">
            This repository provides a{' '}
            <strong>production-ready boilerplate</strong>
            &nbsp;for building and maintaining a scalable design system. It
            helps teams create consistent, accessible, and reusable UI
            components with minimal setup.
          </p>
          <br />
        </section>

        <section className="hfn-mt-4">
          <b className="hfn-mb-1 hfn-mt-4">Getting started</b>
          <div className="code-snippet my-6">
            <CodeSnippet
              code={`git clone https://github.com/HeartfulnessInstitute/hfn-nextjs-boilerplate`}
            />
          </div>
          <div className="code-snippet my-6">
            <CodeSnippet code={`npm install`} />
          </div>
        </section>
      </div>
    </>
  );
}

export default QuickStart;
