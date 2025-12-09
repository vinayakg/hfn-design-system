import React from 'react';
import type { Meta } from '@storybook/react';
import DonationCard from './DonationCard';
import ProfileCard from './ProfileCard';
import NewsCard from './NewsCard';
import ProductCard from './ProductCard';
import { CodeWindow } from '@/components/shared/CodeWindow';

const meta: Meta<typeof DonationCard> = {
  title: 'Blocks/Card',
};

export default meta;

export const Variant = () => {
  const donationCode = `import { HFNDonationCard } from '@hfn-uicore/core';
  
<HFNDonationCard title={<p className="font-bold">Tiny Drops Make a Mighty Ocean</p>}
  subtitle={<p>How Fifty Rupees a Day Can Change Hundreds of Lives.</p>}
  description={
    <p>
      Like drops in an ocean, your daily kindness builds a sea of hope and
      change with Heartfulness.
    </p>
  }
  imageSrc="https://cdn-prod.heartfulness.org/ancillary-assets/slider1sq_2126841034_8242bd1640.jpg"
  imageAlt="Scenic landscape"
  width="360px"
  contentPosition="bottom"
  cardContentClassName="hfn-p-6"
  overlayIcons={[
    {
      name: 'heart',
      onClick: () => {},
      bgClassName: 'hfn-bg-blue-P300',
      colorClassName: '#fff',
      className: 'shadow-lg cursor-pointer z-10',
      position: 'bottom-right',
      shapeClassName: 'rounded',
      size: 20,
    },
  ]}
  statData={{
    icon: { name: 'home', size: 24 },
    title: 'Presence in Countries',
    value: '160+',
  }}
  readMoreLabel="Read More"
  readMoreNewTab
  readMoreUrl="/test"
/>`.trim();

  const profileCardCode = `import { HFNProfileCard } from '@hfn-uicore/core';
  
<HFNProfileCard imageSrc="https://cdn-prod.heartfulness.org/ancillary-assets/slider1sq_2126841034_8242bd1640.jpg"
  title={
    <div>
      <p className="font-bold">Shri Ram Nath Kovind</p>
      <p className="font-semibold hfn-pt-1">
        Former President of India
      </p>
    </div>
  }
  description={
    <p>
      "Daaji's insights empower us to find inner peace amidst life’s
      dualities, offering a timeless path to clarity and resilience in
      our complex world."
    </p>
  }
  readMoreLabel="Read More"
  readMoreNewTab
  readMoreUrl="/test"
  width="360px"
  cardContentClassName="hfn-p-4 hfn-mb-4"
  />`.trim();

  const newsCardCode = `import { HFNNewsCard } from '@hfn-uicore/core';
  
<HFNNewsCard imageSrc="https://cdn-prod.heartfulness.org/ancillary-assets/slider1sq_2126841034_8242bd1640.jpg"
  title={<p className="font-bold">Gym Facilities for practitioners</p>}
  description={
    <p>
      "Kanha Gym is equipped with world-class fitness facilities. Gym
      offers the options to workout plans, including weight training…"
    </p>
  }
  readMoreLabel="Read More"
  date="June 20, 2024"
  readMoreNewTab
  readMoreUrl="/test"
  width="360px"
  cardContentClassName="hfn-p-4 hfn-mb-4"
/>`.trim();

  const productCardCode = `import { HFNProductCard } from '@hfn-uicore/core';
  
<HFNProductCard
  title="The Heartfulness Way"
  subtitle="Kamlesh D. Patel"
  description="A practical guide to meditation and mindfulness, offering simple techniques for inner peace and personal growth."
  image="https://cdn-prod.heartfulness.org/ancillary-assets/slider1sq_2126841034_8242bd1640.jpg"
  imageAlt="The Heartfulness Way book cover"
  badge={{
    text: "Bestseller",
    bgColor: "#22c55e",
    textColor: "#8A001E",
    borderColor: "#16a34a",
    borderWidth: "2px",
    borderRadius: "9999px",
    padding: "4px 12px"
  }}
  ratings={[
    { platform: "amazon", rating: 4.5, count: 1250 },
    { platform: "goodreads", rating: 4.3, count: 890 }
  ]}
  actions={[
    {
      label: "Buy Now",
      variant: "solid",
      color: "primary",
      iconName: "shopping-cart",
      iconPosition: "left"
    },
    {
      label: "Add to Wishlist",
      variant: "outline",
      onClick: () => {},
      iconName: "heart",
      iconPosition: "left"
    }
  ]}
  audioLink={{
    url: "https://example.com/audio",
    label: "Listen Now",
    iconName: "headphones"
  }}
  knowMoreButton={{
    label: 'Know More',
    variant: 'outline',
    onClick: () => {},
    iconName: 'heart',
    iconPosition: 'left',
  }}
/>`.trim();

  return (
    <div className="">
      <div>
        <h3 className="hfn-h4">Donation Card</h3>
        <hr />
        <div className="flex gap-8 items-start flex-col md:flex-row hfn-pt-4">
          <DonationCard
            title={<p className="font-bold">Tiny Drops Make a Mighty Ocean</p>}
            subtitle={
              <p>How Fifty Rupees a Day Can Change Hundreds of Lives.</p>
            }
            description={
              <p>
                Like drops in an ocean, your daily kindness builds a sea of hope
                and change with Heartfulness.
              </p>
            }
            imageSrc="https://cdn-prod.heartfulness.org/ancillary-assets/slider1sq_2126841034_8242bd1640.jpg"
            imageAlt="Scenic landscape"
            width="360px"
            contentPosition="bottom"
            cardContentClassName="hfn-p-6"
            overlayIcons={[
              {
                name: 'heart',
                onClick: () => {},
                bgClassName: 'hfn-bg-blue-P300',
                colorClassName: '#fff',
                className: 'shadow-lg cursor-pointer z-10',
                position: 'bottom-right',
                shapeClassName: 'rounded',
                size: 20,
              },
            ]}
            statData={{
              icon: { name: 'home', size: 24 },
              title: 'Presence in Countries',
              value: '160+',
            }}
            readMoreLabel="Read More"
            readMoreNewTab
            readMoreUrl="/test"
          />
          <div>
            <CodeWindow code={donationCode} />
          </div>
        </div>
      </div>

      <div className="hfn-pt-6">
        <h3 className="hfn-h4">Profile Card</h3>
        <hr />
        <div className="flex gap-8 items-start flex-col md:flex-row hfn-pt-4">
          <ProfileCard
            imageSrc="https://cdn-prod.heartfulness.org/ancillary-assets/slider1sq_2126841034_8242bd1640.jpg"
            title={
              <div>
                <p className="font-bold">Shri Ram Nath Kovind</p>
                <p className="font-semibold hfn-pt-1">
                  Former President of India
                </p>
              </div>
            }
            description={
              <p>
                "Daaji's insights empower us to find inner peace amidst life’s
                dualities, offering a timeless path to clarity and resilience in
                our complex world."
              </p>
            }
            readMoreLabel="Read More"
            readMoreNewTab
            readMoreUrl="/test"
            width="360px"
            cardContentClassName="hfn-p-4 hfn-mb-4"
          />
          <div>
            <CodeWindow code={profileCardCode} />
          </div>
        </div>
      </div>

      <div className="hfn-pt-6">
        <h3 className="hfn-h4">News Card</h3>
        <hr />
        <div className="flex items-start gap-8 flex-col md:flex-row hfn-pt-4">
          <NewsCard
            imageSrc="https://cdn-prod.heartfulness.org/ancillary-assets/slider1sq_2126841034_8242bd1640.jpg"
            title={
              <p className="font-bold">Gym Facilities for practitioners</p>
            }
            description={
              <p>
                "Kanha Gym is equipped with world-class fitness facilities. Gym
                offers the options to workout plans, including weight training…"
              </p>
            }
            readMoreLabel="Read More"
            date="June 20, 2024"
            readMoreNewTab
            readMoreUrl="/test"
            width="360px"
            cardContentClassName="hfn-p-4 hfn-mb-4"
          />
          <div>
            <CodeWindow code={newsCardCode} />
          </div>
        </div>
      </div>

      <div className="hfn-pt-6">
        <h3 className="hfn-h4">Product Card</h3>
        <hr />
        <div className="flex items-start gap-8 flex-col md:flex-row hfn-pt-4">
          <div style={{ width: '360px' }}>
            <ProductCard
              title="The Heartfulness Way"
              subtitle="Kamlesh D. Patel"
              description="A practical guide to meditation and mindfulness, offering simple techniques for inner peace and personal growth."
              image="https://cdn-prod.heartfulness.org/ancillary-assets/slider1sq_2126841034_8242bd1640.jpg"
              imageAlt="The Heartfulness Way book cover"
              badge={{
                text: 'Bestseller',
                bgColor: '#22c55e',
                textColor: '#8A001E',
                borderColor: '#16a34a',
                borderWidth: '2px',
                borderRadius: '9999px',
                padding: '4px 12px',
              }}
              ratings={[
                { platform: 'amazon', rating: 4.5, count: 1250 },
                { platform: 'goodreads', rating: 4.3, count: 890 },
              ]}
              actions={[
                {
                  label: 'Buy Now',
                  variant: 'solid',
                  onClick: () => {},
                  color: 'primary',
                  iconName: 'shopping-cart',
                  iconPosition: 'left',
                },
                {
                  label: 'Add to Wishlist',
                  variant: 'outline',
                  onClick: () => {},
                  iconName: 'heart',
                  iconPosition: 'left',
                },
              ]}
              audioLink={{
                url: 'https://example.com/audio',
                label: 'Listen Now',
                iconName: 'headphones',
              }}
              knowMoreButton={{
                label: 'Know More',
                variant: 'outline',
                onClick: () => {},
                iconName: 'heart',
                iconPosition: 'left',
              }}
            />
          </div>
          <div>
            <CodeWindow code={productCardCode} />
          </div>
        </div>
      </div>
    </div>
  );
};
