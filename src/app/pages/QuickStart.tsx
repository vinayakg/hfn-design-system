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
        </section>
        <section className="hfn-my-6">
          <b>Highlights</b>
          <ul className="hfn-mt-4">
            <li className="hfn-mt-2">
              <b className="font-medium">Next.js 16</b> - Always start with
              latest version of the framework.
            </li>
            <li className="hfn-mt-2">
              <b className="font-medium">TypeScript</b> - Strongly typed
              development experience.
            </li>
            <li className="hfn-mt-2">
              <b className="font-medium">ESLint & Prettier</b> - Consistent and
              clean code formatting.
            </li>
            <li className="hfn-mt-2">
              <b className="font-medium">Husky & Lint-Staged</b> - Pre-commit
              hooks for better code quality.
            </li>
            <li className="hfn-mt-2">
              <b className="font-medium">HFN Auth (Keyclock)</b> - Pre
              configured global HFN auth.
            </li>
            <li className="hfn-mt-2">
              <b className="font-medium">Valtio</b> - A light weight global
              state management.
            </li>
            <li className="hfn-mt-2">
              <b className="font-medium">HFN UI Core</b> - Pre-integrated
              Heartfulness Design System components.
            </li>
            <li className="hfn-mt-2">
              <b className="font-medium">Layouts</b> - Pre developed layouts for
              common page structures.
            </li>
          </ul>
        </section>
        <section className="hfn-my-4 ">
          <b>Developer Guidelines</b>
          <p className="hfn-mb-2 hfn-mt-2">
            Check the developer guidelines page before getting start with the
            development to understand best practices, do's and dont's while
            using HFN Design System.
            <Link to="/getting-started" className="custom">
              {' '}
              Developer Guidlines{' '}
              <HFNIcon color="#0058c2" name="link" size={14} />
            </Link>
          </p>
        </section>
        <section className="hfn-mt-4">
          <b className="hfn-mb-1 hfn-mt-4">Getting started</b>
          <div className="code-snippet my-4">
            <p>
              Download the source files from the following repository{' '}
              <a
                href="https://github.com/HeartfulnessInstitute/hfn-nextjs-boilerplate"
                target="_blank"
                rel="noopener noreferrer"
                className="custom"
              >
                https://github.com/HeartfulnessInstitute/hfn-nextjs-boilerplate{' '}
                <HFNIcon color="#0058c2" name="external-link" size={14} />
              </a>
            </p>
            <p className="hfn-mt-2">
              Follow the guidelines from the{' '}
              <Link to="/installation" className="custom">
                installation documents{' '}
                <HFNIcon color="#0058c2" name="link" size={14} />
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

export default QuickStart;
