import React from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { Link } from 'react-router-dom';
import { HFNIcon } from '@/components/core/icon';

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
          Get start with new project development in ease.
        </p>
      </div>
      <div className="hfn-text-normal">
        <section>
          <b>Design System Boilerplate</b>
          <p className="hfn-mt-4">
            This repository provides a production-ready boilerplate to
            kick-start new project development. <br />
            It enables teams to quickly bootstrap a vanilla Next.js application
            with HFN UI Core components and industry best practices seamlessly
            integrated into the codebase.
          </p>
          <br />
        </section>

        <section className="hfn-mt-4">
          <b className="hfn-mb-1 hfn-mt-4">Getting started</b>
          <div className="code-snippet my-6">
            <p>
              Download the source files from the below repository,
              https://github.com/HeartfulnessInstitute/hfn-nextjs-boilerplate
            </p>
            <p>
              Follow the guidelines from the installation documents. &nbsp;{' '}
              <Link to="/installation" className="custom">
                Installation <HFNIcon color="#0058c2" name="link" size={14} />
              </Link>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

export default QuickStart;
