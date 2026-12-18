/* eslint-disable @typescript-eslint/no-explicit-any */
import type { RequiredDataFromCollectionSlug } from 'payload'

type PageArgs = {
  mediaMap: Record<string, any>
}

export const about: (args: PageArgs) => RequiredDataFromCollectionSlug<'pages'> = ({
  mediaMap,
}) => {
  return {
    slug: 'about',
    _status: 'published',
    hero: {
      type: 'lowImpact',
      slides: [
        {
          title: 'Authentic Ladakh Experiences',
          subtitle: 'Guided by the people who know the land best.',
          image: mediaMap['about-us-slide.webp'],
        },
      ],
      richText: {
        root: {
          type: 'root',
          children: [
            {
              type: 'heading',
              children: [
                {
                  type: 'text',
                  detail: 0,
                  format: 0,
                  mode: 'normal',
                  style: '',
                  text: 'About Us',
                  version: 1,
                },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              tag: 'h1',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
    },
    layout: [
      {
        enabled: true,
        media: null,
        content: {
          root: {
            type: 'root',
            format: '',
            indent: 0,
            version: 1,
            children: [
              {
                tag: 'h4',
                type: 'heading',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: 'About Vistajourneys',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },

              {
                tag: 'h3',
                type: 'heading',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: 'Born in the Himalayas. Driven by a Passion for Exploration.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: 'Vistajourneys is an adventure travel company specialising in motorcycle tours and immersive travel experiences across the Himalayas and beyond. Founded by a team with deep roots in Ladakh, we bring together local knowledge, years of on-ground experience and a genuine passion for exploring new destinations.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
                textStyle: '',
                textFormat: 0,
              },
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: 'Our journey began in Ladakh in 2016, where we have spent years organising motorcycle expeditions through some of the most spectacular and challenging mountain landscapes. Today, we extend that experience to destinations including Nepal, Bhutan, Rajasthan and Sikkim, offering journeys that combine adventure, culture and exploration.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
                textStyle: '',
                textFormat: 0,
              },
              {
                tag: 'h3',
                type: 'heading',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: 'Our Destinations',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: 'Ladakh remains at the heart of what we do. From April to October, we operate motorcycle tours and adventure journeys across Ladakh, exploring its remote valleys, high mountain passes and traditional villages.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
                textStyle: '',
                textFormat: 0,
              },
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'As the seasons change, our journeys move beyond Ladakh. From November to March, we focus on exploring destinations such as Nepal, Bhutan and Rajasthan, taking advantage of their ideal travel seasons and offering new experiences throughout the year.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
                textStyle: '',
                textFormat: 0,
              },
              {
                tag: 'h3',
                type: 'heading',
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'What Makes Us Different',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: 'We believe great journeys are built on local knowledge, experienced people and attention to detail. Being based in Ladakh gives us a firsthand understanding of the region, its roads, culture and people. We bring the same approach to every destination we operate in, working with experienced local teams and trusted partners to deliver well-organised and memorable travel experiences.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
                textStyle: '',
                textFormat: 0,
              },
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: "Whether it is a challenging motorcycle expedition through the Himalayas, a cultural journey through Bhutan or an exploration of Rajasthan's historic landscapes, our focus remains the same: providing authentic experiences, reliable support and journeys worth remembering.",
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
                textStyle: '',
                textFormat: 0,
              },
              {
                tag: 'h3',
                type: 'heading',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: 'Our Philosophy',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
              },
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,
                children: [
                  {
                    mode: 'normal',
                    text: 'At Vistajourneys, we believe travel is about more than reaching a destination. It is about the people you meet, the cultures you experience and the memories you create along the way.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
                textStyle: '',
                textFormat: 0,
              },
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'We aim to make every journey meaningful, enjoyable and thoughtfully organised, while respecting the places and communities that make each destination special.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 0,
                    version: 1,
                  },
                ],
                direction: null,
                textStyle: '',
                textFormat: 0,
              },
              {
                type: 'paragraph',
                format: '',
                indent: 0,
                version: 1,

                children: [
                  {
                    mode: 'normal',
                    text: 'Vistajourneys - Discover More. Experience More.',
                    type: 'text',
                    style: '',
                    detail: 0,
                    format: 1,
                    version: 1,
                  },
                ],
                direction: null,
                textStyle: '',
                textFormat: 1,
              },
            ],
            direction: 'ltr',
          },
        },
        blockName: 'Content With Media',
        blockType: 'contentWithMedia',
      },
    ],
    meta: {
      description:
        'Ladakh Moto is a local company located right in Leh, providing authentic travel experiences with our deep-rooted knowledge of the region.',
      image: mediaMap['about-us-slide.webp'],
      title: 'Discover Leh Ladakh with Expert Local Guides - Ladakh Moto',
    },
    title: 'About Us',
  }
}
