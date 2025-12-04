'use client';

import React from 'react';

type Card = {
  logo: string;
  title: string;
  description: string;
};
const BASE_PATH = 'https://heartfulness.org/';

export default function DiscoverPurpose() {
  const cards: Card[] = [
    {
      logo: '/in-en/celebrations/icon-1.png',
      title: 'Inner Acceleration',
      description:
        'The concentrated spiritual field created by thousands of meditators often leads to leaps in inner growth, novel insights, and renewed commitment to one’s spiritual practice.',
    },
    {
      logo: '/in-en/celebrations/icon-2.png',
      title: 'Realign with your Heart',
      description:
        'An opportunity to turn inward and rediscover the quiet joy that lives at the center of your being.',
    },
    {
      logo: '/in-en/celebrations/icon-3.png',
      title: 'Connection and Community',
      description:
        'Basant brings together seekers from around the world in an atmosphere of warmth, silence, and shared purpose. In this collective space, differences fade and hearts connect naturally.',
    },
  ];

  return (
    <section>
      <div className="md:container-default-less-padding mx-auto hfn-my-6 px-4 text-center">
        <h2 className="font-pfDisplay text-2xl font-semibold md:text-3xl">
          Discover the Deeper Purpose
        </h2>
        <p className="my-4 mb-6 font-publicsan text-sm font-medium text-[#454950]">
          Basant Celebration brings deeply enriching experiences that nurture
          inner peace, connection, and transformation
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col items-center rounded-xl border border-[#EAEAEA] bg-white p-6 py-8 text-center shadow-none transition-shadow"
            >
              <img
                src={`${BASE_PATH}${card.logo}`}
                alt={card.title}
                width={70}
                height={70}
                className="mb-5 h-[25px] w-[27px]"
              />
              <h3 className="mb-2 font-publicsan text-lg font-semibold">
                {card.title}
              </h3>
              <p className="font-publicsan text-sm leading-6 text-[#454950]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
