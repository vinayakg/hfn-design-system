import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Globe, Mail, Phone } from 'lucide-react';

import { HFNFAQ, HFNTab } from '@/index';

export const contact = {
  ShahjahanpurAshram: {
    transport: 'spn.transport@heartfulness.org',
    accommodation: 'spn.accommodation@heartfulness.org',
    info: 'spn.info@heartfulness.org',
  },
  KanhaShantiVanam: {},
};

const getKanhaContent = () => {
  return (
    <div className="my-4 grid md:mb-0 md:grid-cols-2">
      <div className="parent1 w-full md:w-[95%]">
        <div className="relative mb-8 flex w-full items-center justify-center rounded-lg md:aspect-[4/3] md:h-[300px]">
          <a href="" target="_blank">
            <img
              src={'https://heartfulness.org/in-en/celebrations/kanhamap.png'}
              alt="Location map"
              height={500}
              width={600}
            />
          </a>
        </div>
      </div>
      <div className="parent2">
        <div className="flex flex-col rounded-[5px] border border-[#E8E8E9] p-5 md:flex-row">
          <div className="w-full md:w-2/4">
            {' '}
            <h2 className="color-[#000] mb-3 text-lg font-semibold">
              Kanha Shanti Vanam
            </h2>
            <p className="text-sm font-normal text-[#000000]">
              SRCM Heartfulness Meditation Center, Kanha Village, Chegur,
              Telangana 509328
            </p>
          </div>
          <div className="my-5 justify-end md:my-0 md:flex md:w-2/4 md:items-center">
            <Button
              variant="outline"
              className="duration-400 group gap-0 overflow-hidden rounded-[7px] border-none bg-[#039] px-[10px] py-[14px] text-sm font-bold leading-[24px] text-black text-white transition-transform hover:scale-[1.02] hover:bg-[#027] hover:text-white md:h-[30px] md:w-[70%] md:gap-2 md:py-[20px] md:text-base md:text-white"
              asChild
            >
              <a href="" target="_blank">
                Get Directions{' '}
                <ArrowUpRight className="min-h-[1.5rem] min-w-[1.5rem] rounded-full p-[5px] transition-transform duration-500 group-hover:rotate-45 md:min-h-[2rem] md:min-w-[2rem] lg:ml-2" />
              </a>
            </Button>
          </div>
        </div>
        <div className="flex rounded-[5px] border border-[#E8E8E9] p-5">
          <div className="grid w-full gap-3 md:grid-cols-2">
            <div className="flex flex-col justify-between">
              <div className="flex">
                <div className="w-1/4">
                  <img
                    src="https://heartfulness.org/in-en/celebrations/time.png"
                    height={40}
                    width={40}
                    alt="time"
                  />
                </div>
                <div className="w-3/4">
                  <span className="text-left md:text-left">
                    <h3 className="text-[1rem] text-lg font-semibold">
                      Timings
                    </h3>
                    <p className="text-sm font-normal text-[#000000]">
                      9 AM - 5 PM
                    </p>
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                className="duration-400 group my-2 h-[36px] min-h-[36px] w-full overflow-hidden rounded-[14px] border-[#00339966] bg-transparent px-[10px] py-[14px] font-poppins text-sm font-bold leading-[24px] text-[#003399] underline transition-transform hover:scale-[1.02] hover:bg-transparent hover:text-[#027] md:my-4 md:w-[95%] md:py-[20px] md:text-base"
                asChild
              >
                <a href="https://heartfulness.org/in-en" target="_blank">
                  <>
                    <Globe className="ml-2 hidden min-h-[1.5rem] min-w-[1.5rem] rounded-full border border-white p-[5px] md:flex md:min-h-[2rem] md:min-w-[2rem]" />
                    heartfulness.org
                  </>
                </a>
              </Button>
            </div>
            <div className="flex flex-col justify-between">
              <div className="flex">
                <div className="w-1/4">
                  <img
                    src="https://heartfulness.org/in-en/celebrations/locations.png"
                    height={40}
                    width={40}
                    alt="time"
                  />
                </div>
                <div className="w-3/4">
                  <span className="text-left">
                    <h3 className="text-lg font-semibold">Location</h3>
                    <p className="text-sm font-normal text-[#000000]">
                      56G9+4H Chegur, Telangana
                    </p>
                  </span>
                </div>
              </div>
              <Button
                variant="outline"
                className="duration-400 group my-2 h-[36px] min-h-[36px] w-full overflow-hidden rounded-[14px] border-[#00339966] bg-transparent px-[10px] py-[14px] font-poppins text-sm font-bold leading-[24px] text-[#003399] underline transition-transform hover:scale-[1.02] hover:bg-transparent hover:text-[#027] md:my-4 md:w-[95%] md:py-[20px] md:text-base"
                asChild
              >
                <a href="tel:18001037726">
                  <>
                    <Phone className="ml-2 hidden min-h-[1.5rem] min-w-[1.5rem] p-[5px] md:flex md:min-h-[2rem] md:min-w-[2rem]" />
                    18001037726
                  </>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const getShahjahanpurContent = () => {
  return (
    <div className="my-4 grid md:mb-0 md:grid-cols-2">
      <div className="parent1 w-full md:w-[95%]">
        <div className="relative mb-8 flex w-full items-center justify-center rounded-lg md:aspect-[4/3] md:h-[300px]">
          <a href="" target="_blank">
            <img
              src={
                'https://heartfulness.org/in-en/celebrations/jahanpurmap.png'
              }
              alt="Location map"
              height={500}
              width={600}
            />
          </a>
        </div>
      </div>
      <div className="parent2">
        <div className="flex flex-col rounded-[5px] border border-[#E8E8E9] p-5 md:flex-row">
          <div className="w-full md:w-2/4">
            {' '}
            <h2 className="color-[#000] mb-3 text-lg font-semibold">
              Shri Ram Chandra Mission Yogashram
            </h2>
            <p className="text-sm font-normal text-[#000000]">
              Mohalla Goharpura, Visrat Rd, Shahjahanpur, Uttar Pradesh 242001
            </p>
          </div>
          <div className="my-5 justify-end md:my-0 md:flex md:w-2/4 md:items-center">
            <Button
              variant="outline"
              className="duration-400 group inline-flex h-9 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-[7px] border border-none border-input bg-[#039] px-[10px] py-[14px] text-sm font-bold leading-[24px] text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#027] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 md:h-[30px] md:w-[70%] md:py-[20px] md:text-base md:text-white [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
              asChild
            >
              <a href="" target="_blank">
                Get Directions
                <ArrowUpRight className="min-h-[1.5rem] min-w-[1.5rem] rounded-full p-[5px] transition-transform duration-500 group-hover:rotate-45 md:min-h-[2rem] md:min-w-[2rem] lg:ml-2" />
              </a>
            </Button>
          </div>
        </div>
        <div className="flex rounded-[5px] border border-[#E8E8E9] p-5">
          <div className="grid w-full md:grid-cols-2">
            <div className="flex flex-col justify-between">
              <div className="flex">
                <div className="w-1/4">
                  <img
                    src="https://heartfulness.org/in-en/celebrations/time.png"
                    height={40}
                    width={40}
                    alt="time"
                  />
                </div>
                <div className="w-3/4">
                  <span className="text-left">
                    <h3 className="text-lg font-semibold">Timings</h3>
                    <p className="text-sm font-normal text-[#000000]">
                      9 AM - 5 PM
                    </p>
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                className="group my-2 h-[36px] min-h-[36px] w-full rounded-[14px] border-[#00339966] bg-transparent px-[10px] py-[14px] font-poppins text-sm font-bold leading-[24px] text-[#003399] underline hover:bg-transparent hover:text-[#027] md:my-4 md:w-[98%] md:py-[20px] md:text-base"
                asChild
              >
                <a href={`mailto:${contact.ShahjahanpurAshram.info}`}>
                  <>
                    <Mail className="hidden min-h-[1.5rem] min-w-[1.5rem] rounded-full border border-white p-[5px] md:flex md:min-h-[2rem] md:min-w-[2rem]" />
                    {contact.ShahjahanpurAshram.info}
                  </>
                </a>
              </Button>
            </div>
            <div className="flex flex-col justify-between">
              <div className="flex">
                <div className="w-1/4">
                  <img
                    src="https://heartfulness.org/in-en/celebrations/locations.png"
                    height={40}
                    width={40}
                    alt="time"
                  />
                </div>
                <div className="w-3/4">
                  <span className="text-left">
                    <h3 className="text-lg font-semibold">Location</h3>
                    <p className="text-sm font-normal text-[#000000]">
                      17.175451° N, 78.218937° E
                    </p>
                  </span>
                </div>
              </div>
              <Button
                variant="outline"
                className="group my-2 h-[36px] min-h-[36px] w-full rounded-[14px] border-[#00339966] bg-transparent px-[10px] py-[14px] font-poppins text-sm font-bold leading-[24px] text-[#003399] underline hover:bg-transparent hover:text-[#027] md:my-4 md:w-[95%] md:py-[20px] md:text-base"
                asChild
              >
                <a href={'tel:040 23579564'}>
                  <>
                    <Phone className="ml-2 hidden min-h-[1.5rem] min-w-[1.5rem] p-[5px] md:flex md:min-h-[2rem] md:min-w-[2rem]" />
                    040 23579564
                  </>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function Venue() {
  const Panels = [
    {
      id: '1',
      header: 'By Road',
      icon: <img src="https://heartfulness.org/in-en/celebrations/road.png" />,
      content: (
        <p className="font-normal text-sm">
          Kanha Shanti Vanam is located off the{' '}
          <b>Hyderabad-Bengaluru National Highway (NH 44).</b>
        </p>
      ),
    },
    {
      id: '5',
      header: 'By Car',
      icon: <img src="https://heartfulness.org/in-en/celebrations/road.png" />,
      content: (
        <p className="font-normal text-sm">
          Drive south on NH 44. Around 19 km past the airport, near the Timmapur
          Checkpost, take a right turn towards Chegur village and follow the
          road to reach the Ashram entrance.
        </p>
      ),
    },
    {
      id: '2',
      header: 'By Bus',
      icon: <img src="https://heartfulness.org/in-en/celebrations/bus.png" />,
      content: (
        <div>
          <p className="font-normal text-sm">
            Bus connectivity to Kanha Shanti Vanam is available from Hyderabad
            city.
          </p>
          <ul className="p-inherit list-disc ml-4">
            {' '}
            <li className="my-2">
              <b>From MGBS (Mahatma Gandhi Bus Station): </b> Take a TSRTC bus
              towards Shadnagar or Jadcherla and get down at the Timmapur
              Checkpost on NH 44.
            </li>{' '}
            <li className="my-2">
              <b>Final Leg:</b> The Ashram is about 10–12 km from the Checkpost
              and can be reached by taxi or auto-rickshaw.
            </li>{' '}
          </ul>
        </div>
      ),
    },

    {
      id: '3',
      header: 'By Train',
      icon: <img src="https://heartfulness.org/in-en/celebrations/train.png" />,
      content: (
        <div>
          <p className="font-normal text-sm">
            The Ashram is easily accessible by train via two nearby stations on
            the Secunderabad–Dhone route:
          </p>
          <ul className="p-inherit list-disc ml-4">
            {' '}
            <li className="my-2">
              <b>Timmapur (TMX):</b> The nearest station, about 12 km from
              Kanha.
            </li>{' '}
            <li className="my-2">
              <b>Shadnagar (SHNR):</b> Approximately 18 km from Kanha.
            </li>{' '}
          </ul>
        </div>
      ),
    },
    {
      id: '4',
      header: 'By Air',
      icon: <img src="https://heartfulness.org/in-en/celebrations/air.png" />,
      content: (
        <div>
          <p className="font-normal text-sm">
            The nearest airport is{' '}
            <b>Rajiv Gandhi International Airport (HYD), Hyderabad.</b>
          </p>
          <ul className="p-inherit list-disc ml-4">
            {' '}
            <li className="my-2">
              <b>Distance:</b> Around 34 km
            </li>{' '}
            <li className="my-2">
              <b>Transport:</b> Prepaid taxis, Uber, or Ola are the most
              convenient options, with a travel time of about 40–60 minutes.
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const JahanpuPanel = [
    {
      id: '1',
      header: 'By Road',
      icon: <img src="https://heartfulness.org/in-en/celebrations/road.png" />,
      content: (
        <div>
          <p className="font-normal text-sm">
            The Shahjahanpur Ashram is well-connected by road, making taxi/car
            and bus excellent options from nearby cities.
          </p>

          <p className="font-normal text-sm hfn-py-2">
            <b>From Delhi</b>
          </p>

          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">Taxi/Car</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Pickup from Home
                    <br />
                    /Office
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">6 hours</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    ₹5,500 – ₹6,500
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Use pre-booked cabs (e.g., Savaari, Ola Outstation). Tolls
                    are extra.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="hfn-py-2 font-normal text-sm">
            <b>From Lucknow</b>
          </p>

          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">Taxi/Car</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Residence Pickup
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    3.5 hours
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    ₹2,500 - ₹3,500
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Use local cab services. Total <br />
                    distance is 175 km.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="hfn-py-2 font-normal text-sm">
            <b>From Bareilly</b>
          </p>

          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">Taxi/Car</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    City Taxi Stand / Residence
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    1.5 hours
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    ₹1,500 - ₹1,700
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    One-way cabs (e.g., Uber <br />
                    Intercity) are available from ₹1543.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ),
    },

    {
      id: '2',
      header: 'By Bus',
      icon: <img src="https://heartfulness.org/in-en/celebrations/bus.png" />,
      content: (
        <div>
          <p className="font-normal text-sm">
            The Shahjahanpur Bus Stand is well-connected through
            <b> UPSRTC (Uttar Pradesh State Road Transport Corporation)</b>{' '}
            services to major nearby cities.
          </p>

          <p className="hfn-py-2">
            <b>From Delhi (ISBT Kashmere Gate)</b>
          </p>
          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">Bus</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    ISBT Kashmere Gate
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    7 to 9 hours
                  </td>
                  <td className="text-md px-2 py-2 text-[#0A0A0B]">
                    Non-AC: ₹528 - ₹630 <br />
                    AC: ₹765 - ₹899+
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    UPSRTC (State) and private buses run frequently (over 70
                    daily services).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="hfn-py-2">
            <b>From Lucknow (LKO)</b>
          </p>
          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">Bus</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Charbagh / Kaiserbagh <br />
                    Bus Stands
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    3 to 4 hours
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Non-AC/General: ₹100 – ₹350
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    UP Roadways/Private buses <br />
                    run every 2 hours.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="hfn-py-2">
            <b>From Bareilly (BE)</b>
          </p>
          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Bus (Very Frequent)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Bareilly Bus Stand (Old/Satellite)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    1.5 to 2 hours
                  </td>
                  <td className="text-md px-2 py-2 text-[#0A0A0B]">
                    <p>Non-AC: ₹124 - ₹150</p>
                    <p>AC: ₹499+</p>
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Over 300 daily bus services (UPSRTC & Private).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <ul className="p-inherit list-disc ml-4">
            <li>
              <p className="hfn-py-2">
                <b>Final Leg:</b> From the main bus stand, local auto-rickshaws
                and taxis are easily available to reach the Ashram in the
                Mishripur area.
              </p>
            </li>
          </ul>
        </div>
      ),
    },

    {
      id: '3',
      header: 'By Train',
      icon: <img src="https://heartfulness.org/in-en/celebrations/train.png" />,
      content: (
        <div>
          <p className="font-normal text-sm">
            The train is the fastest and most reliable option for long
            distances, connecting Shahjahanpur well with major hubs.
          </p>

          <p className="hfn-py-2">
            <b>From Delhi (NDLS/ANVT/DLI)</b>
          </p>

          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Train (Best Option)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    New Delhi (NDLS), Anand Vihar (ANVT), Delhi Jn (DLI)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    5.5 to 7 hours
                  </td>
                  <td className="text-md px-2 py-2 text-[#0A0A0B]">
                    Sleeper: ₹215 - ₹250 <br />
                    AC 3-Tier: ₹580 - ₹640
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Many daily trains (e.g., SHRAMJIVI EXP, LUCKNOW MAIL,
                    PADMAVAT EXP). Book tickets via IRCTC.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="hfn-py-2">
            <b>From Lucknow (LKO/LJN)</b>
          </p>

          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Train (Best Option)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Lucknow Charbagh (LKO/LJN)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    2.5 to 3 hours
                  </td>
                  <td className="text-md px-2 py-2 text-[#0A0A0B]">
                    Sleeper: ₹150 - ₹180 <br />
                    Chair Car (CC): ₹355
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Over 50 direct trains daily. Fastest is LKO NDLS AC EXP (2h
                    27m).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="hfn-py-2">
            <b>From Bareilly (BE)</b>
          </p>

          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Train (Fastest)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Bareilly Junction (BE)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    1 to 1.5 hours
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Sleeper: ₹75 - ₹180 <br />
                    Chair Car (CC): ₹315
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Extremely fast route. Fastest trains take <br /> about 1
                    hour.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
    {
      id: '4',
      header: 'By Air',
      icon: <img src="https://heartfulness.org/in-en/celebrations/air.png" />,
      content: (
        <div>
          <p className="hfn-py-2">
            <b>From Delhi (IGI)</b>
          </p>

          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">Air</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Indira Gandhi Intl. Airport (IGI)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">N/A</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    ₹5,500 – ₹6,500 <br />
                    (Cab fare from LKO / Pantnagar)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Fly to Lucknow (LKO) or Pantnagar (PGH), then take a cab{' '}
                    <br />
                    (6–7 hrs total journey).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="hfn-py-2">
            <b>From Lucknow (LKO)</b>
          </p>

          <div className="w-full overflow-x-auto rounded-[7px] border border-[#E3E3E3] bg-[#E6EBF5]">
            <table className="font-normal text-sm mx-5 my-7 w-[95%]">
              <thead>
                <tr>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Mode
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Origin Hub
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Travel Time
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-1/6 font-semibold">
                    Approx. Fare
                  </td>
                  <td className="px-4 py-2 text-[#4C4748] w-2/6 font-semibold">
                    Key Travel Details (Updated)
                  </td>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">Air</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Chaudhary Charan Singh Intl. <br /> Airport (LKO)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">N/A</td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    ₹3,500 – ₹4,000 (Cab fare)
                  </td>
                  <td className="text-md px-4 py-2 text-[#0A0A0B]">
                    Take an airport taxi/cab <br />
                    for the 3.5-hour drive to Shahjahanpur.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
  ];
  return (
    <div className="hfn-container-xl hfn-mb-8">
      <div className="mb-8 p-4 pb-0 text-center md:text-left">
        <div className="">
          <HFNTab
            activationMode="automatic"
            defaultValue="tab1"
            header={
              <h2 className="color-[#000] font-pfDisplay text-2xl font-bold md:text-3xl">
                Venue & Directions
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
              className: 'border border-[#e5e7eafc] hfn-p-1 rounded-xl w-fit',
            }}
            listAlignment="right"
            onValueChange={() => {}}
            orientation="horizontal"
            size="md"
            triggerMinWidth="120px"
            variant="solid-rounded"
          />
        </div>
      </div>

      <HFNTab
        activationMode="automatic"
        defaultValue="tab1"
        header={
          <h2 className="color-[#000] font-pfDisplay text-2xl font-bold md:text-3xl">
            How to Reach Us
          </h2>
        }
        items={[
          {
            content: <HFNFAQ items={Panels} />,
            id: 'tab1',
            label: 'Kanha Shanti Vanam',
          },
          {
            content: <HFNFAQ items={JahanpuPanel} />,
            id: 'tab2',
            label: 'Shahjahanpur Ashram',
          },
        ]}
        listProps={{
          'aria-label': 'Demo Tabs',
          className: 'border border-[#e5e7eafc] hfn-p-1 rounded-xl w-fit',
        }}
        listAlignment="right"
        onValueChange={() => {}}
        orientation="horizontal"
        size="md"
        triggerMinWidth="120px"
        variant="solid-rounded"
      />
    </div>
  );
}

export default Venue;
