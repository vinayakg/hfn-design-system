import React from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import CodeSnippet from '../components/CodeSnippet';
import { HFNIcon } from '@/components/core/icon';
import { Link } from 'react-router-dom';

function Install() {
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
      title: 'Installation',
    },
  ];

  const artifactLogin = `
registry=https://registry.npmjs.org/

@hfn-uicore:registry=https://\${CODEARTIFACT_DOMAIN}-\${CODEARTIFACT_DOMAIN_OWNER}.d.codeartifact.ap-south-1.amazonaws.com/npm/HFN_npm_packages/
# Auth only for CodeArtifact
//\${CODEARTIFACT_DOMAIN}-\${CODEARTIFACT_DOMAIN_OWNER}.d.codeartifact.ap-south-1.amazonaws.com/npm/HFN_npm_packages/:always-auth=true
//\${CODEARTIFACT_DOMAIN}-\${CODEARTIFACT_DOMAIN_OWNER}.d.codeartifact.ap-south-1.amazonaws.com/npm/HFN_npm_packages/:_authToken=\${CODEARTIFACT_AUTH_TOKEN}`;

  const getTokenMac = `
 export CODEARTIFACT_AUTH_TOKEN=$(aws codeartifact get-authorization-token --domain {{domain}} --domain-owner {{domainOwner}}
  --region ap-south-1 --query authorizationToken --output text)`;

  const getTokenWindows = `
$env:CODEARTIFACT_AUTH_TOKEN = (aws codeartifact get-authorization-token --domain {{domain}} --domain-owner {{domainOwner}}
  --region ap-south-1 --query authorizationToken --output text)`;

  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="mb-8 hfn-text-normal">
        <h3 className="hfn-h3">Installation</h3>
        <p className="hfn-display-3-sm border-b py-4 mb-6">
          Set up your environments, and learn how to use components and compose
          code.
        </p>
        <div className="hfn-mb-10">
          <b>
            Installing @hfn-uicore/core (Private Package from AWS CodeArtifact)
          </b>
          <p className="hfn-text-normal hfn-display-3-sm hfn-pt-3 mb-6">
            This document explains on how to install the package
            @hfn-uicore/core from AWS CodeArtifact.
          </p>
        </div>
        <div className="hfn-mb-10">
          <b>Prerequisites</b>
          <ul className="hfn-text-normal hfn-display-3-sm hfn-pt-3 mb-6">
            <li className="hfn-mb-1">1) Node.js version 20.19.6</li>
            <li className="hfn-mb-1">2) Tailwind CSS version 4.1.1</li>
            <li className="hfn-mb-1">3) npm</li>
            <li className="hfn-mb-1">
              4) AWS CLI installed (For installation, refer to this link{' '}
              <a
                className="custom break-words"
                href="https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html"
                target="_blank"
              >
                https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html{' '}
                <HFNIcon color="#0058c2" name="external-link" size={14} />
              </a>
            </li>
            <li className="hfn-mb-1">
              5) AWS credentials configured (aws configure or SSO)
            </li>
          </ul>
        </div>

        <div className="">
          <p className="my-6">
            Login to AWS CLI with below command, It will asks for Access key,
            Secret key, Region & Output format (json):
          </p>
          <div className="code-snippet my-6">
            <CodeSnippet code={`aws configure`} />
          </div>
          <b className="">One-Time Setup (Local Machine): Per Project .npmrc</b>
          <p className="my-6">Add this .npmrc file in project root:</p>
          <div className="code-snippet">
            <CodeSnippet code={artifactLogin} />
          </div>
        </div>
        <div className="">
          <p className="my-4">This ensures:</p>
          <ul className="hfn-text-normal hfn-display-3-sm mb-6">
            <li className="hfn-mb-1">1) Only the @hfn-core/* scope uses AWS</li>
            <li className="hfn-mb-1">
              2) All other packages will continue to use registry.npmjs.org (
              <a
                className="custom"
                href="https://www.npmjs.com/"
                target="_blank"
              >
                https://www.npmjs.com/{' '}
                <HFNIcon color="#0058c2" name="external-link" size={14} />
              </a>
              )
            </li>
          </ul>
        </div>
        <div className="">
          <b className="">Get Token</b>
          <p className="my-6">
            The below command gets token from aws and stores in
            "CODEARTIFACT_AUTH_TOKEN" variable. It will be accessed by .npmrc
            file
          </p>
          <p className="my-6">For macOS/Linux:</p>
          <div className="code-snippet">
            <CodeSnippet code={getTokenMac} />
          </div>
          <p className="my-6">For Windows PowerShell:</p>
          <div className="code-snippet">
            <CodeSnippet code={getTokenWindows} />
          </div>
          <p className="my-6">Run installation command:</p>
          <div className="code-snippet">
            <CodeSnippet code={`npm install @hfn-uicore/core`} />
          </div>
          <p className="my-6">
            Finally check the developer guidelines page before getting start
            with the development to understand best practices, do's and dont's
            while using HFN Design System -{' '}
            <Link to="/getting-started" className="custom">
              {' '}
              Developer Guidlines{' '}
              <HFNIcon color="#0058c2" name="link" size={14} />
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}

export default Install;
