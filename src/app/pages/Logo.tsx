import { Breadcrumb, BreadcrumbItem } from '@/components/core/breadcrumb';
import { HFNContent, HFNHeading, HFNIcon, HFNImage } from '@/index';

const logoData = [
  {
    id: 1,
    url: 'https://primary-assets.heartfulness.org/strapi-assets/Group_1171281472_1_675311f17c.svg',
    title: 'Purity Weaves Destiny - Black',
    imageBg: 'hfn-bg-semantic-white',
  },
  {
    id: 2,
    url: 'https://primary-assets.heartfulness.org/strapi-assets/Group_1171281469_a2f1ebd4f5.svg',
    title: 'Purity Weaves Destiny - White',
    imageBg: 'hfn-bg-grey-100',
  },
  {
    id: 3,
    url: 'https://primary-assets.heartfulness.org/strapi-assets/Group_1171281472_32be8e1dc9.svg',
    title: 'Purity Weaves Destiny - Purple',
    cardBg: 'hfn-bg-semantic-white',
  },

  {
    id: 4,
    url: 'https://primary-assets.heartfulness.org/strapi-assets/Group_1171281471_60b50ac7a0.svg',
    title: 'Purity Weaves Destiny - Gold',
    imageBg: 'hfn-bg-semantic-white',
  },
  {
    id: 5,
    url: 'https://primary-assets.heartfulness.org/strapi-assets/Group_1171281470_6a1b13e7f7.svg',
    title: 'Purity Weaves Destiny - Blue',
    imageBg: 'hfn-bg-semantic-white',
  },
];

export const Logo = () => {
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
      title: 'Logo',
    },
  ];

  const handleCopy = async (imageLink) => {
    try {
      await navigator.clipboard.writeText(imageLink);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = async (imageLink) => {
    try {
      const response = await fetch(imageLink);
      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Heartfulness_Logo.svg';
      document.body.appendChild(a);
      a.click();

      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
    }
  };

  return (
    <>
      <Breadcrumb className="mb-6" items={breadCrumbItems} />
      <div className="hfn-mb-8">
        <HFNHeading size="md" content="Heartfulness Logo" />
        <HFNContent
          size="lg"
          content="Access the official Heartfulness logo assets in different color variations.
The Heartfulness logo link can be copied, and the logo can be downloaded as needed for use of application development based on project requirements."
        />
      </div>
      <div className="hfn-row">
        {logoData?.map((logo) => {
          return (
            <div className="hfn-grid-col-12 hfn-grid-col-md-6">
              <div className="hfn-container-grid bg-white rounded-lg shadow-[0_0_20px_rgba(0,0,0,0.08)] hfn-p-8 hfn-mb-6">
                <div className="hfn-row items-center">
                  <div className="hfn-grid-col-12 hfn-grid-col-lg-5 flex justify-center lg:block">
                    <div
                      className={`w-[300px] mx-auto md:mx-0 p-8 rounded-lg border border-gray-50 ${logo.imageBg}`}
                    >
                      <HFNImage alt="Image" src={logo.url} />
                    </div>
                  </div>

                  <div className="hfn-grid-col-12 hfn-grid-col-lg-5 text-center lg:text-left">
                    <HFNHeading size="sm" content={logo.title} />
                  </div>

                  <div className="hfn-grid-col-12 hfn-grid-col-lg-2 flex gap-4 items-center justify-center">
                    <div
                      className="cursor-pointer"
                      onClick={() => {
                        handleCopy(logo.url);
                      }}
                    >
                      <HFNIcon color="#000000" name="copy" size={24} />
                    </div>
                    <div
                      className="cursor-pointer"
                      onClick={() => {
                        handleDownload(logo.url);
                      }}
                    >
                      <HFNIcon color="#000000" name="download" size={24} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
