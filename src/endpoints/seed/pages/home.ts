/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { RequiredDataFromCollectionSlug } from 'payload'
import type { Media, Page } from '@/payload-types'

type HomeArgs = {
  mediaMap: Record<string, any>
}

export const home: (args: HomeArgs) => RequiredDataFromCollectionSlug<'pages'> = ({ mediaMap }) => {
  return {
    slug: 'home',
    _status: 'published',
    hero: {
      type: 'highImpact',
      slides: [
        {
          image: mediaMap['slide1.webp'],
          title: 'Discover Ladakh',
          subtitle: 'Discover the magic of the mighty Himalayas.',
          offerTitle: 'Your Himalayan Adventure Awaits',
          offerDescription:
            'Explore our handpicked Ladakh motorcycle tours, from scenic valley rides to thrilling high-altitude expeditions.',
          offerBtnText: 'Explore Ladakh',
          offerUrl: 'https://vistajourneys.com/bike-tours/ladakh-adventure',
          cta1Text: 'View Tours',
          cta1Url: '/bike-tours/ladakh-adventure',
          cta2Text: 'Enquire Now',
          cta2Url: null,
        },
        {
          image: mediaMap['slide2.webp'],
          title: 'Umling La Expedition',
          subtitle: "Conquer the world's highest motorable pass",
          offerTitle: 'The Ultimate High-Altitude Ride',
          offerDescription:
            'Experience remote Himalayan landscapes, pristine lakes and legendary mountain roads on our Ladakh expeditions.',
          offerBtnText: 'Discover Umling La',
          offerUrl: 'https://vistajourneys.com/bike-tours/ladakh-adventure',
          cta1Text: 'Explore Tour',
          cta1Url: '/bike-tours/leh-ladakh-adventure',
          cta2Text: 'Enquire Now',
          cta2Url: null,
        },
        {
          image: mediaMap['slide3.webp'],
          title: 'Nepal Motorcycle Adventures',
          subtitle: 'Discover Nepal, one ride at a time.',
          offerTitle: 'Explore the Nepal Himalayas',
          offerDescription:
            "Discover our motorcycle journeys through Nepal's dramatic mountain roads, traditional villages and breathtaking valleys.",
          offerBtnText: 'Explore Nepal',
          offerUrl: 'https://vistajourneys.com/bike-tours/nepal-adventure',
          cta1Text: 'View Tour',
          cta1Url: '/bike-tours/nepal-adventure',
          cta2Text: 'Enquire Now',
          cta2Url: null,
        },
        {
          image: mediaMap['slide4.webp'],
          title: 'Bhutan Motorcycle Adventure',
          subtitle: 'Ride through the Kingdom of Happiness.',
          offerTitle: 'Experience the Land of the Thunder Dragon',
          offerDescription:
            "Explore Bhutan's iconic mountain passes, historic dzongs and beautiful valleys on an unforgettable motorcycle journey.",
          offerBtnText: 'Discover Bhutan',
          offerUrl: 'https://vistajourneys.com/bike-tours/bhutan-adventure',
          cta1Text: 'View Tour',
          cta1Url: '/bike-tours/bhutan-adventure',
          cta2Text: 'Enquire Now',
          cta2Url: null,
        },
        {
          image: mediaMap['slide5.webp'],
          title: 'Rajasthan Motorcycle Adventure',
          subtitle: 'Discover the colours of royal Rajasthan.',
          offerTitle: 'Discover Royal Rajasthan',
          offerDescription:
            "From Jaisalmer's golden dunes to Udaipur's beautiful lakes, experience the best of Rajasthan on two wheels.",
          offerBtnText: 'Explore Rajasthan',
          offerUrl: 'https://vistajourneys.com/bike-tours/rajasthan-adventure',
          cta1Text: 'View Tour',
          cta1Url: '/bike-tours/rajasthan-adventure',
          cta2Text: 'Enquire Now',
          cta2Url: null,
        },
      ].filter((slide) => slide.image),
    },
    layout: [
      {
        blockName: null,
        blockType: 'companyIntro',
        enabled: true,
        title: 'Why Choose Ladakh Moto?',
        subTitle: 'Authentic Adventures Guided By Locals',
        content: {
          root: {
            children: [
              {
                children: [
                  {
                    detail: 0,
                    format: 0,
                    mode: 'normal',
                    style: '',
                    text: 'Ladakh Moto is a local company located in the center of Leh, Ladakh and a trusted choice for Leh Ladakh bike tours and adventure travel in the region. As local travel experts, we provide authentic and seamless travel experiences with full accountability and deep knowledge of Ladakh. Please read more to know why to choose Ladakh Moto?',
                    type: 'text',
                    version: 1,
                  },
                ],
                direction: null,
                format: '',
                indent: 0,
                type: 'paragraph',
                version: 1,
                textFormat: 0,
                textStyle: '',
              },
            ],
            direction: null,
            format: '',
            indent: 0,
            type: 'root',
            version: 1,
          },
        },
        readMore: {
          root: {
            children: [
              {
                children: [
                  {
                    detail: 0,
                    format: 0,
                    mode: 'normal',
                    style: '',
                    text: "Being a direct provider ensures personalized service, immediate support, and careful attention to detail so your entire journey runs smoothly. Whether you're planning one of our bike tours across Ladakh, need a road captain, or require mechanical support, our experienced local team is here to help.",
                    type: 'text',
                    version: 1,
                  },
                ],
                direction: null,
                format: '',
                indent: 0,
                type: 'paragraph',
                version: 1,
                textFormat: 0,
                textStyle: '',
              },
              {
                children: [
                  {
                    detail: 0,
                    format: 0,
                    mode: 'normal',
                    style: '',
                    text: 'Why choose Ladakh Moto? Because when you travel with us, you not only experience an unforgettable adventure through Leh and Ladakh, you also support a local enterprise committed to responsible and sustainable tourism.',
                    type: 'text',
                    version: 1,
                  },
                ],
                direction: null,
                format: '',
                indent: 0,
                type: 'paragraph',
                version: 1,
                textFormat: 0,
                textStyle: '',
              },
            ],
            direction: null,
            format: '',
            indent: 0,
            type: 'root',
            version: 1,
          },
        },
      },
      // {
      //   blockType: 'dealOfTheDay',
      //   enabled: true,
      //   image: mediaMap['slide1.webp'],
      //   title: 'DEAL OF THE DAY',
      //   subTitle: 'Exclusive Ride Package',
      //   description:
      //     'Conquer the highest motorable passes in the world, ride along the pristine Pangong Lake.',
      //   startDate: '2026-07-20T00:00:00.000Z',
      //   endDate: '2026-07-30T00:00:00.000Z',
      //   price: 'Starting at $2,500.00',
      //   url: '/bike-tours/leh-ladakh-adventure',
      //   buttonText: 'Book This Deal',
      // },
      {
        enabled: true,
        title: null,
        limit: 6,
        blockName: null,
        blockType: 'ladakhAdventures',
        categories: [],
      },
      {
        enabled: true,
        title: null,
        limit: 6,
        blockName: null,
        blockType: 'bhutanAdventures',
        categories: [],
      },
      {
        enabled: true,
        title: null,
        limit: 6,
        blockName: null,
        blockType: 'nepalAdventures',
        categories: [],
      },
      {
        enabled: true,
        title: null,
        limit: 6,
        blockName: null,
        blockType: 'rajasthanAdventures',
        categories: [],
      },
      {
        enabled: true,
        title: null,
        blockName: null,
        blockType: 'highlightsBlock',
      },
      {
        enabled: true,
        title: null,
        blockName: null,
        blockType: 'hotelsBlock',
      },
    ],
    meta: {
      description:
        'Ladakh Moto is a local travel agency in Ladakh specializing in motorcycle tours, adventure rides, and customized bike tour packages in and around Leh',
      image: mediaMap['slide1.webp'],
      title: 'Local Travel Experts for Leh Ladakh Bike Tours | Ladakh Moto',
    },
    title: 'Home',
  }
}
