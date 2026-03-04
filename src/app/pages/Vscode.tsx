import React, { useEffect } from 'react';
import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { HFNIcon } from '@/components/core/icon';
import { useLocation, Link } from 'react-router-dom';
import vscodeInstallImg from '../../../src/assets/dashboard/vscode-install.png';
import vscodeExtImg from '../../../src/assets/dashboard/vscode-ext-rounded.png';

const VSCODE_EXT_FILE =
  'https://cdn-prod.heartfulness.org/vscode/hfn-1.0.1.vsix';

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

  const location = useLocation();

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
        <h3 className="hfn-h3">VScode Extension</h3>
        <p className="hfn-text-normal hfn-display-3-sm border-b py-4 mb-6">
          Download the HFN design system VScode extension (VSIX) to access all
          components within your IDE.
        </p>
      </div>
      <div className="hfn-text-normal">
        <div className="hfn-mb-10">
          <p className="hfn-text-normal hfn-display-3-sm hfn-pt-3 mb-6">
            <b>Quick Links</b>
            <ul className="hfn-mt-3">
              <li className="hfn-mb-2">
                <Link to="#download">
                  Download Extension{' '}
                  <HFNIcon color="#666" name="link" size={14} />
                </Link>
              </li>
              <li className="hfn-mb-2">
                <Link to="#installation">
                  Installation <HFNIcon color="#666" name="link" size={14} />
                </Link>
              </li>
              <li className="hfn-mb-2">
                <Link to="#features">
                  Extension Features{' '}
                  <HFNIcon color="#666" name="link" size={14} />
                </Link>
              </li>
            </ul>
          </p>
        </div>
        <div className="hfn-mb-10" id="download">
          <b>Download Extension</b>
          <p className="hfn-text-normal hfn-display-3-sm hfn-pt-3 mb-6">
            Click the following link for downloading the HFN design system
            VScode extension:{' '}
            <Link className="custom" to={VSCODE_EXT_FILE}>
              Download VSIX file{' '}
              <HFNIcon color="#0058c2" name="link" size={14} />
            </Link>
          </p>
        </div>
        <div className="hfn-mb-10" id="installation">
          <b>Installation</b>
          <ul className="hfn-text-normal hfn-display-3-sm hfn-pt-3 mb-6">
            <li className="hfn-mb-2">
              1) In VScode extension, navigate to Extension menu from sidebar.
            </li>
            <li className="hfn-mb-2">
              2) On top right corner of the panel, Click on the three dots icon.
            </li>
            <li className="hfn-mb-2">3) Choose install from VISX.</li>
            <li className="hfn-mb-2">
              4) Select the downloaded file and install.
            </li>
            <li className="hfn-mb-2">
              5) Once installed, we wil see the HFN icon in the left side bar.
            </li>
            <li className="hfn-mb-2">
              6) Refer to the below screen shots for reference.
            </li>
            <p className="hfn-my-8">
              <img
                className="w-[100%] md:w-[70%]"
                src={vscodeInstallImg}
                alt="VScode Installation Step 1"
              />
            </p>
          </ul>
        </div>

        <div className="" id="whyvscode">
          <b className="">Why VScode Extension:</b>
          <ul className="hfn-mb-12 hfn-mt-3">
            <li className="hfn-mb-2">
              <span className="inline-block hfn-pb-1 border-b">
                Snippets insertion:
              </span>{' '}
              Instantly insert snippets into the code without searching document
              or copy pasting.
            </li>
            <li className="hfn-mb-2">
              <span className="inline-block hfn-pb-1 border-b">
                Accelerate Onboarding:
              </span>{' '}
              New team members can discover HFN components from the IDE.
            </li>
            <li className="hfn-mb-2">
              <span className="inline-block hfn-pb-1 border-b">
                Streamline Workflow:
              </span>{' '}
              No need to switch between browser and editor, everything is
              available within VScode
            </li>
          </ul>
        </div>

        <div className="" id="features">
          <b className="">Features:</b>
          <ul className="hfn-mb-8 hfn-mt-3">
            <li className="hfn-mb-2">Sidebar explorer for components</li>
            <li className="hfn-mb-2">Search components in ease</li>
            <li className="hfn-mb-2">
              Easy navigation to docs for any components
            </li>
            <li className="hfn-mb-2">
              Smart snippet insertion which adds component in cursor point and
              relevant import statement
            </li>
            <li className="hfn-mb-2">
              Smart autocomplete of attributes and values for HFN components
            </li>
          </ul>
        </div>
        <p className="hfn-my-10">
          <img
            className="w-[100%] md:w-[680px]"
            src={vscodeExtImg}
            alt="VScode HFN Extension"
          />
        </p>
      </div>
    </>
  );
}

export default Inspiration;
