import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import { HFNButton, HFNCard, HFNTab } from '@/index';

function Amenities() {
  const [activeTransport, setActiveTransport] = useState('hotels');

  interface kanhaHotelProps {
    id: string;
    name: string;
    Image: string;
    description: string;
    BtnName: string;
    BtnURL: string;
    HotelURL: string;
  }

  const KanhaHotels = [
    {
      id: '1',
      name: 'The Pearl - Rest Well',
      Image: 'https://heartfulness.org/in-en/celebrations/Executive1.png',
      description:
        'Nestled in the serene greenery of Kanha Shanti Vanam, The Pearl is a 4-star hotel offering luxury and rejuvenation.',
      BtnName: 'pearl.reservation@heartfulness.org',
      BtnURL: 'pearl.reservation@heartfulness.org',
      HotelURL: 'https://pearlhotel.in/',
    },
    {
      id: '2',
      name: 'North Guestroom',
      Image: 'https://heartfulness.org/in-en/celebrations/Executive2.png',
      description:
        "Experience comfort and tranquility in the North Guestroom, designed for a stay amidst Kanha's serene surroundings",
      BtnName: 'guestroom@heartfulness.org',
      BtnURL: 'guestroom@heartfulness.org',
      HotelURL: '#',
    },
  ];

  const JahanpurHotels = [
    {
      BtnName: 'The Grand Arc Hotel and Convention',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/The%2BGrand%2BArc%2BHotel%2Band%2BConvention%2BCentre%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'Hotel Royal Panna',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Hotel%2BRoyal%2BPanna%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'Hotel Classic',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Hotel%2BClassic%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'Hotel Grand Inn',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Hotel%2BGrand%2BInn%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'Hotel The Ark',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Hotel%2BThe%2BArk%2BShahjahanpur%2BUP',
    },
    {
      BtnName: '⁠Rahi Tourist Bungalow',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Rahi%2BTourist%2BBungalow%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'Hotel Swagat',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Hotel%2BSwagat%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'The Narayana Hotel',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/The%2BNarayana%2BHotel%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'Pankhi Hotel',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Pankhi%2BHotel%2BShahjahanpur%2BUP',
    },
    {
      BtnName: '⁠Hotel Satyam',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Hotel%2BSatyam%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'Hotel Savoy Grand',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Hotel%2BSavoy%2BGrand%2BShahjahanpur%2BUP',
    },
    {
      BtnName: '⁠Hotel All Is Well',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Hotel%2BAll%2BIs%2BWell%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'Hotel Park Inn',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Hotel%2BPark%2BInn%2BShahjahanpur%2BUP',
    },
    {
      BtnName: 'Mezbaan Hotel',
      BtnURL:
        'https://www.google.com/search?q=https://www.google.com/maps/search/Mezbaan%2BHotel%2BShahjahanpur%2BUP',
    },
  ];

  const JahanpurAirports = [
    {
      BtnName: '⁠Bareilly Airport, Bareilly',
    },
    {
      BtnName: '⁠Chaudhary Charan Singh Int. Airport',
    },
    {
      BtnName: 'Pantnagar Airport, Pantnagar, UK',
    },
    {
      BtnName: 'Maharshi Valmiki Int. Airport, Ayodhya, UP',
    },
    {
      BtnName: '⁠Indira Gandhi Int. Airport, Delhi ',
    },
  ];

  const JahanpurAshrams = [
    {
      BtnName: 'Bareilly',
    },
    {
      BtnName: 'Gola Gokaran Nath',
    },
    {
      BtnName: 'Sitapur ',
    },
    {
      BtnName: 'Fatehgarh',
    },
  ];

  const JahanpurCities = [
    {
      BtnName: 'Hardoi ',
    },
    {
      BtnName: 'Gola Gokaran Nath',
    },
    {
      BtnName: 'Fatehgarh  ',
    },
    {
      BtnName: 'Sitapur ',
    },
    {
      BtnName: 'Lakhimpur Kheri   ',
    },
    {
      BtnName: 'Bareilly  ',
    },
  ];

  const getShahjahanpurHotel = () => {
    return (
      <div className="my-5 grid gap-3 md:grid-cols-3 md:justify-items-center">
        {JahanpurHotels.map((hotelData, id) => {
          return (
            <Button
              key={id}
              variant="outline"
              className="duration-400 group my-3 h-auto w-full overflow-hidden text-wrap rounded-[9px] border-none bg-[#E6EBF580] px-1 font-poppins text-sm leading-[24px] text-[#003399] transition-transform hover:scale-[1.02] hover:text-[#027] hover:underline md:h-[36px] md:h-[40px] md:min-h-[36px] md:w-[98%] md:text-nowrap md:px-4 md:text-base"
              onClick={() => {
                //   router.push(hotelData?.BtnURL);
              }}
            >
              {hotelData?.BtnName}
              <ArrowUpRight className="top-right-arrow m-0 min-h-[1.5rem] min-w-[1.5rem] rounded-full border border-white p-[5px] hover:block md:min-h-[2rem] md:min-w-[2rem]" />
            </Button>
          );
        })}
      </div>
    );
  };

  const getShahjahanpurAirport = () => {
    return (
      <div className="my-5 grid gap-3 md:grid-cols-3 md:justify-items-center">
        {JahanpurAirports.map((hotelData, id) => {
          return (
            <Button
              key={id}
              variant="outline"
              className="duration-400 group pointer-events-none my-3 h-auto w-full overflow-hidden text-wrap rounded-[9px] border-none bg-[#E6EBF580] px-1 font-poppins text-sm leading-[24px] text-[#003399] transition-transform hover:scale-[1.02] hover:text-[#027] md:h-[36px] md:h-[40px] md:min-h-[36px] md:w-[98%] md:text-nowrap md:px-4 md:text-base"
            >
              {hotelData?.BtnName}
            </Button>
          );
        })}
      </div>
    );
  };

  const getShahjahanpurAshrams = () => {
    return (
      <div className="my-5 grid gap-3 md:grid-cols-3 md:justify-items-center">
        {JahanpurAshrams.map((hotelData, id) => {
          return (
            <Button
              key={id}
              variant="outline"
              className="duration-400 group pointer-events-none my-3 h-auto w-full overflow-hidden text-wrap rounded-[9px] border-none bg-[#E6EBF580] px-1 font-poppins text-sm leading-[24px] text-[#003399] transition-transform hover:scale-[1.02] hover:text-[#027] md:h-[36px] md:h-[40px] md:min-h-[36px] md:w-[98%] md:text-nowrap md:px-4 md:text-base"
            >
              {hotelData?.BtnName}
            </Button>
          );
        })}
      </div>
    );
  };

  const getShahjahanpurCities = () => {
    return (
      <div className="my-5 grid gap-3 md:grid-cols-3 md:justify-items-center">
        {JahanpurCities.map((hotelData, id) => {
          return (
            <Button
              key={id}
              variant="outline"
              className="duration-400 group pointer-events-none my-3 h-auto w-full overflow-hidden text-wrap rounded-[9px] border-none bg-[#E6EBF580] px-1 font-poppins text-sm leading-[24px] text-[#003399] transition-transform hover:scale-[1.02] hover:text-[#027] md:h-[36px] md:h-[40px] md:min-h-[36px] md:w-[98%] md:text-nowrap md:px-4 md:text-base"
            >
              {hotelData?.BtnName}
            </Button>
          );
        })}
      </div>
    );
  };

  const getShahjahanpurContent = () => {
    return (
      <div className="rounded-xl hfn-p-4 w-full flex-1 border border-[#EAEAEA]">
        <h2 className="m-0 text-center font-publicsan text-xl font-semibold capitalize text-[#000] md:text-2xl">
          {activeTransport} Near Shahjahanpur Ashram
        </h2>
        <p className="text-md m-0 p-2 text-center font-publicsan font-normal leading-[22px] text-[#454950]">
          <span className="capitalize">{activeTransport}</span> in close
          proximity to the ashram
        </p>
        <HFNTab
          activationMode="automatic"
          defaultValue="hotels"
          items={[
            {
              content: getShahjahanpurHotel(),
              id: 'hotels',
              label: 'Hotels',
            },
            {
              content: getShahjahanpurAirport(),
              id: 'airports',
              label: 'Airports',
            },
            {
              content: getShahjahanpurAshrams(),
              id: 'ashrams',
              label: 'Ashrams',
            },
            {
              content: getShahjahanpurCities(),
              id: 'cities',
              label: 'Cities',
            },
          ]}
          listProps={{
            'aria-label': 'Demo Tabs',
            className:
              'flex overflow-x-auto whitespace-nowrap gap-2 border border-[#e5e7eafc] hfn-p-1 rounded-xl sm:flex-nowrap sm:justify-end',
          }}
          listAlignment="center"
          onValueChange={(val) => {
            setActiveTransport(val);
          }}
          orientation="horizontal"
          size="md"
          triggerMinWidth="120px"
          variant="solid-rounded"
        />
      </div>
    );
  };

  const getKanhaHoteletails = (hotelData: kanhaHotelProps) => {
    return (
      <div className="rounded-xl text-card-foreground my-5 flex w-full flex-wrap border border-[#EAEAEA] bg-[#E6EBF580] p-5 shadow-none transition-transform ease-in-out">
        <div className="my-2 w-full md:my-0 md:w-1/4">
          <img
            src={hotelData?.Image}
            height={200}
            width={200}
            alt={hotelData?.Image}
            className="mx-auto object-fill"
          />
        </div>
        <div className="flex w-full flex-col md:w-3/4 md:px-3">
          <a
            className={`text-md font-publicsan hfn-p-1 font-semibold text-[#003399] ${hotelData?.HotelURL === '#' && 'pointer-events-none'}`}
            href={hotelData?.HotelURL}
            target="_blank"
          >
            {hotelData?.name}
          </a>
          <p className="font-publicsan hfn-p-1 hfn-mb-2 text-sm text-[#4c4748]">
            {hotelData?.description}
          </p>
          <HFNButton
            variant="outline"
            label={hotelData?.BtnName}
            className="hfn-m-1"
            size="sm"
            iconName="globe"
          />
        </div>
      </div>
    );
  };

  const getKanhaHotel = () => {
    return (
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {KanhaHotels.map((data) => {
          return (
            <HFNCard
              key={data?.id}
              className="my-5 flex w-full flex-wrap border-0 bg-[#E6EBF580] shadow-none transition-transform ease-in-out"
              description={getKanhaHoteletails(data)}
            ></HFNCard>
          );
        })}
      </div>
    );
  };

  const getKanhaAirport = () => {
    return (
      <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
        <table className="mx-5 my-7 w-[95%]">
          <thead>
            <tr>
              <th className="px-4 py-2 font-publicsan text-sm font-normal text-[#4C4748]">
                Airport
              </th>
              <th className="px-4 py-2 font-publicsan text-sm font-normal text-[#4C4748]">
                Location
              </th>
              <th className="px-4 py-2 font-publicsan text-sm font-normal text-[#4C4748]">
                Distance to Ashram
              </th>
              <th className="px-4 py-2 font-publicsan text-sm font-normal text-[#4C4748]">
                Approx. Travel Time
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-md px-4 py-2 font-publicsan font-semibold text-[#0A0A0B]">
                Rajiv Gandhi International Airport (RGIA)
              </td>
              <td className="text-md px-4 py-2 font-publicsan font-semibold text-[#0A0A0B]">
                Shamshabad, Hyderabad
              </td>
              <td className="text-md px-4 py-2 font-publicsan font-semibold text-[#0A0A0B]">
                31-40 km
              </td>
              <td className="text-md px-4 py-2 font-publicsan font-semibold text-[#0A0A0B]">
                40-60 mins
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  const getKanhaCities = () => {
    return (
      <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
        <table className="mx-5 my-7 w-[95%]">
          <thead>
            <tr>
              <th className="px-4 py-2 font-publicsan text-sm font-normal text-[#4C4748]">
                Location Type{' '}
              </th>
              <th className="px-4 py-2 font-publicsan text-sm font-normal text-[#4C4748]">
                Name
              </th>
              <th className="px-4 py-2 font-publicsan text-sm font-normal text-[#4C4748]">
                Distance to Ashram{' '}
              </th>
              <th className="px-4 py-2 font-publicsan text-sm font-normal text-[#4C4748]">
                Approx. Travel Time
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-md px-4 py-2 font-publicsan font-semibold text-[#0A0A0B]">
                Major City{' '}
              </td>
              <td className="text-md px-4 py-2 font-publicsan font-semibold text-[#0A0A0B]">
                Hyderabad City (outskirts){' '}
              </td>
              <td className="text-md px-4 py-2 font-publicsan font-semibold text-[#0A0A0B]">
                40-50 km{' '}
              </td>
              <td className="text-md px-4 py-2 font-publicsan font-semibold text-[#0A0A0B]">
                1 - 1.5 hrs
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };
  const getKanhaContent = () => {
    return (
      <div className="rounded-xl  hfn-p-4 w-full flex-1 border border-[#EAEAEA]">
        <h2 className="m-0 text-center font-publicsan text-xl font-semibold capitalize text-[#000] md:text-2xl">
          {activeTransport} Near Kanha Shanti Vanam
        </h2>
        <p className="text-md m-0 p-2 text-center font-publicsan font-normal leading-[22px] text-[#454950]">
          <span className="capitalize">{activeTransport}</span> in close
          proximity to the ashram
        </p>
        <div className="mt-3 justify-center">
          <div className="flex flex-row justify-center md:justify-end">
            <HFNTab
              activationMode="automatic"
              defaultValue="hotels"
              items={[
                {
                  content: getKanhaHotel(),
                  id: 'hotels',
                  label: 'Hotels',
                },
                {
                  content: getKanhaAirport(),
                  id: 'airports',
                  label: 'Airports',
                },
                {
                  content: getKanhaCities(),
                  id: 'cities',
                  label: 'Cities',
                },
              ]}
              listProps={{
                'aria-label': 'Demo Tabs',
                className:
                  'whitespace-nowrap gap-2 border border-[#e5e7eafc] rounded-xl hfn-p-1 sm:flex-nowrap sm:justify-end',
              }}
              listAlignment="center"
              onValueChange={(val) => {
                setActiveTransport(val);
              }}
              orientation="horizontal"
              size="md"
              triggerMinWidth="120px"
              variant="solid-rounded"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="hfn-container-xl">
      <div className="hfn-py-4 pb-0 text-center md:text-left">
        <div className="">
          <div className="hfn-my-4">
            <HFNTab
              activationMode="automatic"
              defaultValue="tab1"
              header={
                <h2 className="color-[#000] font-pfDisplay text-2xl font-bold md:text-3xl">
                  Connectivity and Nearby Amenities
                </h2>
              }
              items={[
                {
                  content: getKanhaContent(),
                  id: 'tab1',
                  label: 'Kanha Shanti Vanam',
                },
                {
                  content: getShahjahanpurContent(),
                  id: 'tab2',
                  label: 'Shahjahanpur Ashram',
                },
              ]}
              listProps={{
                'aria-label': 'Demo Tabs',
                className:
                  'flex overflow-x-auto whitespace-nowrap gap-2 border border-[#e5e7eafc] hfn-p-1 rounded-xl sm:flex-nowrap sm:justify-end',
              }}
              listAlignment="right"
              onValueChange={() => {
                setActiveTransport('hotels');
              }}
              orientation="horizontal"
              size="md"
              triggerMinWidth="120px"
              variant="solid-rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Amenities;
